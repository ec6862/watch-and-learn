---
status: accepted
date: 2026-12-09
decision-makers: project author
---

# Desktop app builds as CommonJS

## Context and Problem Statement

The other packages in the monorepo (such as `@wal/types`) are ES modules:
their `package.json` sets `"type": "module"`. `apps/desktop` is the first
package that does not. The Electron overlay has three pieces: the main
process, a preload script, and the renderer (the web page). The preload
script is the only code allowed to bridge the sandboxed page and Electron.

[ADR 0003](0003-electron-for-the-desktop-overlay.md) chose Electron, and the
desktop app turns on `sandbox: true`, `contextIsolation: true`, and
`nodeIntegration: false` so the web page cannot reach Node or the user's
files. A sandboxed preload script cannot be an ES module. Electron only
loads ESM preload scripts when the sandbox is off, and electron-vite names
them `.mjs` in that case.

Should the desktop app build as ESM like the rest of the repo, or as
CommonJS?

## Decision Drivers

- Keep the renderer sandbox on, because it will show text from a network
  service and later save data (ADR 0002)
- One simple build setup that a learner can understand
- Workspace packages (`@wal/types`, later `@wal/zh`) must still be usable,
  even though they are ES modules
- Avoid per-file overrides that could be forgotten later

## Considered Options

- CommonJS output (no `"type": "module"` in `apps/desktop/package.json`)
- ESM output with `sandbox: false`
- ESM for the main process, with a separate CommonJS build for the preload
  script

## Decision Outcome

Chosen option: **CommonJS output**. `apps/desktop/package.json` does not set
`"type": "module"`, so electron-vite builds `out/main/index.js` and
`out/preload/index.js` as CommonJS. The sandbox stays on.

The source code is still written as ES modules (`import` and `export`).
Only the built output is CommonJS. The tsconfigs use `module: ESNext` and
`moduleResolution: Bundler` because Vite does the bundling, not Node.

### Consequences

- Good, because the sandbox stays on, so the renderer cannot touch Node,
  Electron, or the file system directly.
- Good, because there is no extra build configuration. electron-vite's
  defaults produce a working preload.
- Good, because workspace packages and renderer libraries are listed in
  `devDependencies`, so electron-vite bundles them into the output. ES-only
  packages such as `@wal/types` still work inside a CommonJS build.
- Bad, because `apps/desktop` differs from the other packages. The ESLint
  config must be named `eslint.config.mjs` (a `.js` file would be read as
  CommonJS), and `__dirname` is available in the main process where ESM
  code would use `import.meta`.
- Bad, because adding `"type": "module"` later looks like a harmless
  cleanup but would turn the preload into an ES module and break it. That
  is the reason for this record.
- Neutral: the main process is not using ESM-only Node features, and
  Electron's own ESM support for it is not needed yet.

## Pros and Cons of the Options

### CommonJS output

- Good, because it works with the sandbox on and needs no extra setup.
- Bad, because it is different from the rest of the repo.

### ESM output with `sandbox: false`

- Good, because the whole app, preload included, matches the other packages.
- Bad, because it gives up the sandbox. A bug or injected script in the
  page would get a much more powerful preload environment.

### ESM main process with a separate CommonJS preload build

- Good, because the main process matches the rest of the repo and the
  sandbox stays on.
- Bad, because it needs custom output settings for the preload script and
  two module formats in one app. This option was not tried, because the
  benefit is small for an app with one main-process file today. It can be
  revisited by a new ADR if the main process grows.
