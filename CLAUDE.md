# watch-and-learn

Portfolio language-learning app, Chinese (Mandarin, Simplified) first.
Overview: @README.md. Session flow: @docs/architecture.md.
Decisions live in docs/adr/ (trimmed MADR 4). Read the relevant ADR before
changing architecture. New decisions get a new ADR; never rewrite an
accepted one.

## Stack

- pnpm 12 workspaces + Turborepo; package scope `@wal/`
- apps/: desktop (Electron + electron-vite + React), api (NestJS),
  web (Next.js), mobile (Expo, review only).
- packages/: config (strict tsconfig base, ESLint preset
  `@wal/config/eslint`, Prettier), types (zod)
- TypeScript 6, strict. Do not upgrade to TS 7: typescript-eslint doesn't
  support it.
- Node 26 via fnm (`.node-version` is the only version file; no `.nvmrc`)
- Postgres 18 in Docker (`infra/docker-compose.yml`)

## Commands

- `pnpm turbo run build lint typecheck`: what CI runs
- `pnpm format` / `pnpm format:check`
- `pnpm db:up` / `pnpm db:down` / `pnpm db:logs`
- `pnpm --filter <package> <script>`: run a script in one package

## Conventions

- Conventional Commits, enforced by commitlint (`feat:`, `fix:`, `docs:`,
  `chore:`, ...)
- Husky pre-commit runs lint-staged. Every package with an ESLint config
  has its own `.lintstagedrc.json`.
- LF line endings; Prettier formats everything.
- Build-script approvals go in `allowBuilds` in `pnpm-workspace.yaml`.
- In apps/desktop, workspace packages and renderer libraries go in
  `devDependencies` so electron-vite bundles them.
- Only text is stored, never audio (ADR 0002).

## Windows environment

- Native Windows (not WSL), PowerShell, Cursor.
- Node and pnpm come from fnm's default (`aliases\default` on the user
  PATH), so they work in Claude Code without any `fnm env` setup.
- Use `where.exe`, not `where`.
- Never create files with PowerShell `echo` or `>` (writes UTF-16). Use file
  editing tools.

## Gotchas

- After a fresh install, run `pnpm --filter @wal/desktop exec install-electron`
  (`pnpm install` doesn't download the Electron binary).
- Keep `.specstory/` out of git. It is listed in `.gitignore`; don't remove it.

## How to work with me

I'm a recent CS grad learning these tools.

- Go one step at a time. After each step, stop and wait for me.
- Before editing, explain what each tool or file does, why it was chosen,
  and what it does for the project. Assume no prior knowledge.
- Give a time estimate for each step.
- Look up current versions and docs instead of relying on memory.
- You may run commands (`pnpm install`, builds, lint, typecheck) after I
  approve them, and fix the errors you find.
- Never commit or push. I review the changes and commit and push myself
  from Cursor's Terminal tab.
- End each step with a checklist: every change made and what it's for. Mark
  each item "verified" (with the command and its result) or "not verified"
  (with why).
- At the end of each session, update docs/status.md (last step done, next
  step, open questions, new gotchas). Don't commit it; I'll review and commit.
- If a change alters the plan, also update docs/roadmap.md and add a row to
  its "Changes to the plan" table.
