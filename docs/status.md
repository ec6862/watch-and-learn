# Status

Where the project is right now. Updated at the end of every working session.
The full plan is in [roadmap.md](roadmap.md).

**Last updated:** 2026-12-17

## Current position

- **Phase:** 1, Audio capture spike
- **Last step done:** Electron app scaffolded in `apps/desktop` with
  electron-vite; the caption bar runs (ADR 0005: desktop builds as CommonJS)
- **Next step:** capture system audio with loopback, starting the Phase 1
  spike (to confirm in the next planning chat)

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
- [ ] System audio capture (loopback)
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

## Recent gotchas

Lasting gotchas belong in `CLAUDE.md`. List only new ones here until they are
moved there.

- (none yet)
