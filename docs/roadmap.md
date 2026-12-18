# Roadmap

The plan for watch-and-learn: 10 weeks across Phases 0–9. Every phase has an
exit criterion, so "done" is never a judgment call. Current position and next
steps live in [status.md](status.md). The reasoning behind decisions lives in
[adr/](adr/).

This is a plan, not a contract. When it changes, edit this file in the same
commit as the change and note why under [Changes to the plan](#changes-to-the-plan).

## Principles

1. **Kill the biggest risk first.** If Windows system-audio capture doesn't
   work, nothing else matters.
2. **Thin end-to-end slices, not whole layers.** Get one path working from
   capture to web page, then widen it.
3. **Contracts before code.** Shared zod types in `@wal/types` are imported by
   every app.
4. **Testable without a live video.** A replay mode feeds a recorded WAV
   through the pipeline, so development and CI don't need YouTube playing.
5. **Ship at every milestone.** Tag a release so the history tells the story.

## Phases

| Phase                         | When       | Goal and key work                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Exit criterion                                                                                                               |
| ----------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| 0. Foundations                | Days 1–3   | Monorepo, quality gates (ESLint, Prettier, Husky, commitlint), CI, Postgres via Compose, README (why, goals, non-goals), ADRs, Mermaid diagrams                                                                                                                                                                                                                                                                                                                                                                                                                                      | CI green on a structured repo; README explains the "why"                                                                     |
| 1. Audio capture spike        | Days 3–7   | Electron loopback capture via `setDisplayMediaRequestHandler` (check current Electron docs); AudioWorklet downsamples to 16 kHz mono PCM16; live volume meter; save a 60-second capture locally to check it sounds right (kept in `fixtures/audio/local/`, not committed); committed test fixtures are self-recorded or openly licensed (ADR 0006). Fallback if it fails: Chrome extension `tabCapture`                                                                                                                                                                              | Play a Chinese video, the meter moves, and the saved WAV plays back correctly                                                |
| 2. Streaming transcription    | Week 2     | API WebSocket gateway proxies speech-to-text (no keys in the client); short-lived token auth; event protocol in `@wal/types` (`session.start`, `audio.chunk`, `transcript.interim`, `transcript.final`, `session.end`, `error`); compare AWS Transcribe and Deepgram on the fixture and record the choice in an ADR; provider behind one interface; word segmentation (`Intl.Segmenter`) on final segments; reconnect handling; replay mode                                                                                                                                          | A Node test or CLI streams the fixture through the gateway and prints correct Chinese transcript events with word boundaries |
| 3. Overlay UI                 | Weeks 2–3  | Transparent, always-on-top overlay that clicks through until hovered; hover a word for an instant CC-CEDICT lookup (`@wal/zh`); click a word to save it; drag-select to save a phrase; darken only the caption strip on hover (the rest of the overlay stays transparent); freeze captions while hovered and keep a scrollback of the last few lines; only final captions are clickable; pinyin toggle; save locally first, then sync; toolbar (Start/Pause, Done) plus a global hotkey; connecting/listening/reconnecting/error states; sandboxed renderer with a typed preload IPC | Live captions, hover to freeze, hover lookups, click or drag-select words into a local word bank                             |
| 4. Backend core               | Weeks 3–4  | Postgres tables: users, sessions, transcript_segments, vocab_items (reviews come in Phase 7); Prisma or Drizzle; REST with OpenAPI generated from zod; auth (desktop signs in through the system browser and a deep link); Done flow: stop, flush, finalize, sync idempotently, open `/sessions/:id`                                                                                                                                                                                                                                                                                 | Log in on desktop, run a session, click Done, and land on the right session page with saved words                            |
| 5. Web app                    | Weeks 4–5  | Session list and detail (transcript with saved words highlighted, add missed words); word bank (search, filter, bulk actions); settings; TanStack Query, shared api-client, shadcn/ui; loading, empty, and error states                                                                                                                                                                                                                                                                                                                                                              | Full loop: capture, Done, review, edit words                                                                                 |
| 6. AI layer                   | Weeks 5–6  | Enrichment for each saved word: the meaning used in its saved sentence (a dictionary lists every meaning, ADR 0004), part of speech, 2–3 level-appropriate example sentences, usage note; zod-validated JSON with retries; background job, cached by word/language/level; per-user limits, token logging, timeouts; transcript text treated as untrusted input; eval set of ~50 words plus a scoring script                                                                                                                                                                          | A saved word gets a validated, cached enrichment, and the eval script reports an accuracy number                             |
| 7. Spaced repetition + mobile | Weeks 7–8  | SM-2 as a pure, unit-tested function in `packages/srs`; "due today" endpoint; web review UI; Expo app (expo-router) with review queue, word bank, history, push notifications, offline review queue, EAS Build. Mobile is review only                                                                                                                                                                                                                                                                                                                                                | A word saved on desktop shows up as a due card on the phone the next day                                                     |
| 8. Deploy + harden            | Weeks 8–9  | API container on AWS (ECS Fargate or App Runner), RDS, Secrets Manager, WebSocket-capable load balancer; web hosting; electron-builder installers on GitHub Releases with electron-updater; CI/CD to staging and production; security pass; logging, error tracking, key metrics; Terraform as a stretch goal                                                                                                                                                                                                                                                                        | Someone else installs the app, logs in, and completes a session against production                                           |
| 9. Users, docs, launch        | Weeks 9–10 | 5–10 real learners; fix the top issues; 60–90 second demo video and GIF; final README (diagrams, ADR index, limitations, lessons learned); write-up                                                                                                                                                                                                                                                                                                                                                                                                                                  | Real users have completed sessions, and their feedback is written up                                                         |

**Cross-cutting:** Vitest unit tests, Testcontainers integration tests,
Playwright end-to-end tests (Electron included); small PRs with descriptions;
docs updated in the same PR as the code.

## Milestones

| Release | Contents                                        | Target        |
| ------- | ----------------------------------------------- | ------------- |
| v0.1    | Audio spike plus live transcript in the overlay | End of week 3 |
| v0.2    | Auth, persistence, click-to-save, Done flow     | End of week 4 |
| v0.3    | Web app plus AI enrichment                      | End of week 6 |
| v0.4    | Spaced repetition plus Expo                     | End of week 8 |
| v1.0    | Deployed, installer released, user tested       | Week 10       |

v0.2 is resume-ready.

## If behind schedule, cut in this order

1. Terraform
2. Offline mobile sync
3. Push notifications
4. Polished Expo app (keep web review only)
5. Multi-language support

Never cut the overlay, the Done flow, or AI enrichment.

## Changes to the plan

| Date       | Change                                                                                                                                                                                | Why                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 2026-11    | Target language is Chinese (Mandarin, Simplified), not Korean. Phase 6 picks the in-context meaning instead of finding dictionary forms of conjugated words                           | Chinese words don't conjugate; see ADR 0002 and 0004                          |
| 2026-11    | Phase 3 interaction follows ADR 0004: hover lookups from a local dictionary, drag-to-select phrases, pinyin toggle; no AI calls in the overlay                                        | Hover lookups must be instant and free                                        |
| 2026-12-17 | This file replaces the roadmap pasted into each day's chat                                                                                                                            | One source of truth that doesn't drift                                        |
| 2026-12-17 | Restored Day 3 overlay decisions missing from the first draft: darken only the caption strip on hover, freeze captions while hovered with a scrollback, only final captions clickable | They were agreed on Day 3 but dropped from this file                          |
| 2026-12-17 | Phase 1 saves a 60-second capture locally for a sound check instead of committing a WAV fixture; committed fixtures are self-recorded or openly licensed                              | Real-show audio is copyrighted and stays out of the public repo; see ADR 0006 |
