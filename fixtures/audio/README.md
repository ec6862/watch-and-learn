# Audio fixtures

Test audio for development: checking that capture sounds right, replay mode
and automated tests, and comparing speech-to-text providers. The reasoning
is in [ADR 0006](../../docs/adr/0006-test-audio-fixtures.md).

## Committed vs local

- **Committed** (`fixtures/audio/`): only self-recorded or openly licensed
  clips.
- **Local** (`fixtures/audio/local/`): clips captured from real shows or
  videos. This folder is gitignored. Use it for informal checks only, and
  never commit its contents.

## Transcripts

Every committed clip has a matching transcript next to it:

```
fixtures/audio/
├── greeting.wav
└── greeting.expected.txt   # the exact transcript of greeting.wav
```

Tests compare the speech-to-text output against `<name>.expected.txt`.
