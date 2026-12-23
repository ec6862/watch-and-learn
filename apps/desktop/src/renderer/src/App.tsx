import { useEffect, useRef, useState } from "react";

const SAMPLE_CAPTION = "我们今天去市场买一些新鲜的水果。";

type AudioStatus =
  | { state: "off" }
  | { state: "starting" }
  | { state: "connected" }
  | { state: "error"; message: string };

function statusText(status: AudioStatus): string {
  switch (status.state) {
    case "off":
    case "starting":
      return "Audio: off";
    case "connected":
      return "Audio: connected";
    case "error":
      return `Audio: error (${status.message})`;
  }
}

function stopTracks(stream: MediaStream): void {
  for (const track of stream.getTracks()) {
    track.stop();
  }
}

// Asks for system audio. The main process decides what this request receives.
async function captureSystemAudio(): Promise<MediaStream> {
  const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });

  // Only the sound is wanted, so drop the screen video straight away.
  for (const track of stream.getVideoTracks()) {
    track.stop();
    stream.removeTrack(track);
  }

  const [audioTrack] = stream.getAudioTracks();
  if (!audioTrack) {
    stopTracks(stream);
    throw new Error("no audio track");
  }

  console.log("Audio track label:", audioTrack.label);
  console.log("Audio track readyState:", audioTrack.readyState);
  console.log("Audio track settings:", audioTrack.getSettings());

  return stream;
}

export function App() {
  const [status, setStatus] = useState<AudioStatus>({ state: "off" });
  const streamRef = useRef<MediaStream | null>(null);

  // Release the capture if the component goes away (e.g. a dev hot reload).
  useEffect(
    () => () => {
      if (streamRef.current) {
        stopTracks(streamRef.current);
      }
    },
    [],
  );

  async function start(): Promise<void> {
    setStatus({ state: "starting" });
    try {
      const stream = await captureSystemAudio();
      streamRef.current = stream;
      // "ended" fires if the capture stops by itself, not when we call stop().
      stream.getAudioTracks()[0]?.addEventListener("ended", () => {
        streamRef.current = null;
        setStatus({ state: "error", message: "audio track ended" });
      });
      setStatus({ state: "connected" });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setStatus({ state: "error", message });
    }
  }

  function stop(): void {
    if (streamRef.current) {
      stopTracks(streamRef.current);
      streamRef.current = null;
    }
    setStatus({ state: "off" });
  }

  const connected = status.state === "connected";

  return (
    <div className="caption-bar">
      <div>{SAMPLE_CAPTION}</div>
      <div className="audio-controls">
        <button
          type="button"
          disabled={status.state === "starting"}
          onClick={() => {
            if (connected) {
              stop();
            } else {
              void start();
            }
          }}
        >
          {connected ? "Stop" : "Start"}
        </button>
        <span>{statusText(status)}</span>
      </div>
    </div>
  );
}
