# Status

Where the project is right now. Updated at the end of every working session.
The full plan is in [roadmap.md](roadmap.md).

**Last updated:** 2026-12-22

## Current position

- **Phase:** 1, Audio capture spike
- **Last step done:** system audio capture with loopback. Manual test passed
  in dev mode (with Spotify playing): "Audio: connected", a `live` track
  labelled "System audio", and Stop returned to "Audio: off"
- **Next step:** live volume meter. It is also the first proof that the track
  carries real sound, not just that it is `live`

## Done

- [x] **Phase 0, Foundations:** monorepo (pnpm workspaces + Turborepo),
      `@wal/config` and `@wal/types`, Husky + lint-staged + commitlint, GitHub
      Actions CI, Postgres 18 via `pnpm db:up`, README, ADRs 0001–0004,
      architecture diagrams
- [x] Desktop app scaffold with the caption bar running; ADR 0005
- [x] ADR 0006: test audio fixtures (committed clips are self-recorded or
      openly licensed; real-show clips stay local)

## In progress: Phase 1

- [x] Electron app scaffold
- [x] System audio capture (loopback)
- [ ] AudioWorklet downsampling to 16 kHz mono PCM16
- [ ] Live volume meter
- [ ] Save a 60-second capture locally to check it sounds right (in
      `fixtures/audio/local/`, not committed)
- [ ] Record a committed test fixture (self-recorded or openly licensed) with
      its `.expected.txt`
- [ ] Exit check: play a Chinese video, the meter moves, the WAV plays back

## Open questions

- **Speech-to-text provider:** AWS Transcribe or Deepgram. Decide in Phase 2
  by measuring both on the WAV fixture, then write an ADR.
- **Smaller first release:** whether to aim for a thinner end-to-end version
  (overlay → captions → save → web page) before following every phase in
  order. Not decided.
- **Later choices:** Prisma or Drizzle (Phase 4), auth provider (Phase 4),
  web hosting (Phase 8).

## Known issues (fix later)

Both are unlikely edge cases in `App.tsx`, found with temporary tests:

- Audio is not stopped if the page reloads while Start is still connecting
- A track that has already ended still shows "Audio: connected"

## Recent gotchas

Lasting gotchas belong in `CLAUDE.md`. List only new ones here until they are
moved there.

- Electron rejects `getDisplayMedia()` until the main process registers
  `session.setDisplayMediaRequestHandler`
- `getDisplayMedia()` needs a video source even for audio only. We grant a
  screen and stop the video track in the renderer
- `audio: "loopback"` is documented as Windows only (macOS needs a separate
  check before porting)
- The loopback track has `echoCancellation`, `noiseSuppression`, and
  `autoGainControl` on by default (48 kHz, mono). These are meant for
  microphones; try turning them off in the volume meter step
- The overlay is too small to dock dev tools in, so `dev` opens them in a
  separate window
