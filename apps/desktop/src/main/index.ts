import { join } from "node:path";
import { app, BrowserWindow, screen } from "electron";

const BAR_WIDTH = 900;
const BAR_HEIGHT = 120;
const BOTTOM_MARGIN = 40;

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
  } else {
    void win.loadFile(join(__dirname, "../renderer/index.html"));
  }

  return win;
}

void app.whenReady().then(() => {
  createOverlayWindow();
});

app.on("window-all-closed", () => {
  app.quit();
});
