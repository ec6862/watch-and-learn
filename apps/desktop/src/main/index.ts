import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { app, BrowserWindow, desktopCapturer, screen, session, type WebFrameMain } from "electron";

const BAR_WIDTH = 900;
const BAR_HEIGHT = 120;
const BOTTOM_MARGIN = 40;
const RENDERER_FILE = join(__dirname, "../renderer/index.html");

function createOverlayWindow(): BrowserWindow {
  // workArea is the screen minus the taskbar, so the bar never hides behind it.
  const { x, y, width, height } = screen.getPrimaryDisplay().workArea;

  const win = new BrowserWindow({
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    x: Math.round(x + (width - BAR_WIDTH) / 2),
    y: Math.round(y + height - BAR_HEIGHT - BOTTOM_MARGIN),
    transparent: true,
    frame: false,
    hasShadow: false,
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
    },
  });

  // The "screen-saver" level keeps the bar above fullscreen video players.
  win.setAlwaysOnTop(true, "screen-saver");

  const devServerUrl = process.env.ELECTRON_RENDERER_URL;
  if (devServerUrl) {
    void win.loadURL(devServerUrl);
    // The bar is too small to dock dev tools in, so open them separately.
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    void win.loadFile(RENDERER_FILE);
  }

  return win;
}

// True if the URL is the page createOverlayWindow() loads.
function isOverlayUrl(url: string): boolean {
  const devServerUrl = process.env.ELECTRON_RENDERER_URL;
  if (devServerUrl) {
    return new URL(url).origin === new URL(devServerUrl).origin;
  }
  // Windows paths ignore case, and Chromium may change the drive letter's case.
  return (
    url.startsWith("file:") && fileURLToPath(url).toLowerCase() === RENDERER_FILE.toLowerCase()
  );
}

// True only for the overlay window's top frame while it shows our own page.
function isFromOverlay(frame: WebFrameMain | null, overlay: BrowserWindow | null): boolean {
  if (!frame || !overlay) {
    return false;
  }
  const { mainFrame } = overlay.webContents;
  return (
    frame.processId === mainFrame.processId &&
    frame.routingId === mainFrame.routingId &&
    isOverlayUrl(frame.url)
  );
}

// Answers getDisplayMedia() calls from the renderer. "loopback" is the system
// audio (everything the computer is playing) and works on Windows.
function registerLoopbackHandler(getOverlay: () => BrowserWindow | null): void {
  session.defaultSession.setDisplayMediaRequestHandler((request, callback) => {
    if (!isFromOverlay(request.frame, getOverlay())) {
      callback(null);
      return;
    }

    // getDisplayMedia() always needs a video source, so we offer the first
    // screen. The renderer stops the video track as soon as it gets it.
    desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 0, height: 0 } }).then(
      ([source]) => {
        callback(source ? { video: source, audio: "loopback" } : null);
      },
      (error: unknown) => {
        console.error("Could not list screens for audio capture:", error);
        callback(null);
      },
    );
  });
}

void app.whenReady().then(() => {
  let overlay: BrowserWindow | null = null;
  registerLoopbackHandler(() => overlay);
  overlay = createOverlayWindow();
});

app.on("window-all-closed", () => {
  app.quit();
});
