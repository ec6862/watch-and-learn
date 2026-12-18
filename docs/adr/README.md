# Architecture Decision Records

This folder records the significant technical decisions behind
watch-and-learn: the problem, the options considered, what was chosen,
and the trade-offs accepted.

Records use a trimmed [MADR 4](https://adr.github.io/madr/) template. They
are never rewritten after acceptance. A changed decision gets a new record
that supersedes the old one.

| #                                                                 | Decision                                          | Status   |
| ----------------------------------------------------------------- | ------------------------------------------------- | -------- |
| [0001](0001-monorepo-with-pnpm-workspaces-and-turborepo.md)       | Monorepo with pnpm workspaces and Turborepo       | Accepted |
| [0002](0002-speech-to-text-via-backend-with-text-only-storage.md) | Speech-to-text via the backend, text-only storage | Accepted |
| [0003](0003-electron-for-the-desktop-overlay.md)                  | Electron for the desktop overlay                  | Accepted |
| [0004](0004-chinese-word-segmentation-and-dictionary-lookup.md)   | Chinese word segmentation and dictionary lookup   | Accepted |
| [0005](0005-desktop-app-builds-as-commonjs.md)                    | Desktop app builds as CommonJS                    | Accepted |
| [0006](0006-test-audio-fixtures.md)                               | Test audio fixtures                               | Accepted |
