---
status: accepted
date: 2026-12-17
decision-makers: project author
---

# Test audio fixtures

## Context and Problem Statement

[ADR 0002](0002-speech-to-text-via-backend-with-text-only-storage.md) says
audio is never written to disk. That rule is about users' sessions: the app
must not keep anyone's audio. Development still needs repeatable audio for:

- checking that loopback capture sounds right (Phase 1),
- replay mode and automated tests (Phase 2),
- comparing speech-to-text providers on the same input.

Which audio, if any, may be saved and committed for development?

This record adds to ADR 0002. It does not supersede it, and ADR 0002 still
holds for every user session.

## Decision Drivers

- Tests must be repeatable without a live video
- Accuracy must be measurable against a known transcript
- No copyrighted media in a public repository
- ADR 0002 stays true for every user of the app
- Low effort for a single developer

## Considered Options

- (a) No saved audio at all
- (b) Commit clips captured from real shows
- (c) Commit only self-recorded or openly licensed clips, and keep clips
  captured from real shows local and out of git

## Decision Outcome

Chosen option: **(c)**.

- Committed fixtures live in `fixtures/audio/`. Each has a matching
  `<name>.expected.txt` holding the exact transcript.
- Committed fixtures are self-recorded or openly licensed.
- Clips captured from real content go in `fixtures/audio/local/`, which is
  gitignored. They are for informal checks only, such as hearing whether
  loopback capture sounds right.

### Consequences

- Good, because tests are repeatable without playing a video.
- Good, because accuracy can be measured against a known transcript.
- Good, because no copyrighted media goes into a public repo.
- Good, because ADR 0002 still holds for every user: this applies only to
  development fixtures, never to the app's behavior.
- Bad, because a self-recorded voice is cleaner than real shows (no music,
  no overlapping speech), so test results will look better than real use.
- Bad, because a committed recording of my voice is public.

## Pros and Cons of the Options

### (a) No saved audio

- Good, because it is the simplest reading of ADR 0002.
- Bad, because nothing is repeatable. Replay mode, automated tests, and
  provider comparisons all need the same input every time.

### (b) Commit clips from real shows

- Good, because it matches real use most closely.
- Bad, because it puts copyrighted media in a public repo, which ADR 0002
  set out to avoid.

### (c) Self-recorded or openly licensed clips only

- Good, because it is repeatable, measurable, and legally clean.
- Bad, because it under-represents real audio (see above). Real-show clips
  kept locally cover informal checks, but not automated tests.
