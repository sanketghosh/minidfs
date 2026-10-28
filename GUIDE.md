# Guide to navigate the repository.

A Bun monorepo: shared packages under `packages/`, runnable services under `apps/`.

## Layout

```
apps/
  auth/            @minidfs/app-auth  — Bun.serve wrapper around the auth handler
packages/
  auth/            @minidfs/auth      — better-auth config (server-only)
  database/        @minidfs/database  — Prisma client + migrations
```

`packages/*` are libraries with no runnable entrypoint. `apps/*` are the things you start.

## Setup

```bash
bun install
cp packages/database/.env.example packages/database/.env
cp packages/auth/.env.example packages/auth/.env
bun run db:migrate
```

`packages/database/.env` needs a reachable Postgres. `packages/auth/.env` needs
`BETTER_AUTH_SECRET` (`openssl rand -base64 32`) and `BETTER_AUTH_URL`.

`bun install` runs `prisma generate` via `packages/database`'s postinstall, so the
generated client is always fresh after a schema change.

## Scripts

Run these from the repo root:

| Script                      | What it does                             |
| --------------------------- | ---------------------------------------- |
| `bun run dev`               | Auth server with hot reload on port 3000 |
| `bun run start`             | Auth server, no reload                   |
| `bun run typecheck`         | `tsc --noEmit` across all workspaces     |
| `bun run db:generate`       | Regenerate the Prisma client             |
| `bun run db:migrate`        | Create and apply a migration (dev)       |
| `bun run db:migrate:deploy` | Apply pending migrations (prod)          |
| `bun run db:studio`         | Prisma Studio                            |
| `bun run clean`             | Remove all `node_modules`                |

Each app also exposes its own `dev` / `start` / `typecheck` for running in
isolation via `bun run --cwd apps/auth dev`.

## Why does installing one package reinstall everything?

This is expected in a Bun monorepo, not a bug. There is exactly **one** lockfile
(`bun.lock`) and **one** resolution graph for the whole workspace, so `bun install`
always resolves every workspace at once. I measured `Checked 188 installs across
206 packages` when running `bun install` inside `packages/database` alone.

Three things were making it re-link far more often than necessary, and are now fixed:

- `"@types/bun": "latest"` was pinned to a floating tag in every package. Every
  install re-resolved against the registry. Now pinned to `1.4.2`.
- `"typescript": "^7"` was declared as a `peerDependency` in all three packages.
  Peer deps get re-linked aggressively, and each one installed its own copy of
  TypeScript. Now a single `devDependency` at the root.
- No `bunfig.toml`, so the linker mode was unpinned. `linker = "isolated"` is now
  pinned, and swapping it no longer triggers a full re-link.

To install just one package's dependencies, scope the install:

```bash
bun install --filter @minidfs/database
bun add zod --filter @minidfs/database
```

Verified: `bun install --filter @minidfs/database` from a clean tree populates only
`node_modules/` and `packages/database/node_modules/`, leaving the other workspaces
untouched. Note this still resolves the full graph — it just doesn't write the
unrelated `node_modules` directories.

## Conventions

- One `tsconfig.base.json` at the root; every workspace `tsconfig.json` extends it.
  Don't duplicate compiler options.
- Declare only what a workspace actually imports. `dotenv` was previously used in
  three packages while being declared only at the root, which happened to resolve via
  `node_modules` hoisting and would have broken under stricter resolution.
- `.env` loading resolves relative to the importing file, not the process cwd, so
  packages work regardless of where you launch them from.
- Generated code (`packages/database/src/generated/`) is gitignored.
