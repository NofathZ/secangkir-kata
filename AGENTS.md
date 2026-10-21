# AGENTS.md

Guidance for anyone — human or AI agent — working in this repository. Read [`PLAN.md`](./PLAN.md) for product scope and [`TECHNICAL_DOCUMENTATION.md`](./TECHNICAL_DOCUMENTATION.md) for architecture before making changes.

## Project state

The app is **not scaffolded yet** (pre-Phase 1). Until `package.json` exists, most commands below are targets, not runnable. Keep planning docs in sync when decisions change.

## Stack

- Next.js (App Router) + TypeScript (strict)
- PostgreSQL + Prisma
- Search: Postgres FTS + pg_trgm + intent→topic mapping (no runtime AI)
- Tailwind CSS · next-intl (locales: `en`, `id`)
- Tests: Vitest (unit/integration), Playwright (E2E)
- Hosting: Vercel + managed Postgres

## Commands

Run these from the repository root once the app is scaffolded. Prefer `workdir` over `cd`.

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Unit/integration tests | `npm run test` |
| E2E tests | `npm run test:e2e` |
| Prisma migrate (dev) | `npx prisma migrate dev` |
| Prisma migrate (deploy) | `npx prisma migrate deploy` |
| Generate Prisma client | `npx prisma generate` |
| Seed content | `npm run seed` |
| Validate content | `npm run validate:content` |
| Generate AI drafts | `npm run drafts:generate` |

CI must pass lint, typecheck, unit, integration, and content validation before deploy.

## Conventions

- **TypeScript strict.** No `any` without justification. Validate all external input with Zod.
- **No comments unless asked.** Code should read clearly on its own.
- **Both locales.** Any user-facing string must exist in `en` and `id` message catalogs. Content must have both translations or be explicitly flagged as missing.
- **Canonical taxonomy.** Topics use language-neutral keys; never create locale-specific topic keys.
- **No runtime AI.** LLM calls happen only in the build-time content pipeline.
- **Rights first.** Respect `rightsStatus`; never store verbatim text beyond the allowed cap. See `docs/CONTENT-GUIDELINES.md`.
- **Search is configurable.** Ranking weights and limits live in `lib/config`, not hardcoded.
- **Accessibility.** Semantic HTML, keyboard navigability, focus states, contrast targets (WCAG 2.1 AA).
- **Keep the reading experience calm.** No autoplay, no ads, no clutter. Optional audio is off by default.

## Where things live

- Pages: `app/[locale]/...` · API: `app/api/...`
- Shared components: `components/`
- DB access: `lib/db/` · Search logic: `lib/search/` · Validation: `lib/validation/`
- Prisma schema + migrations: `prisma/`
- Content: `content/` · Pipeline scripts: `scripts/`
- Tests: `tests/{unit,integration,e2e}/`

## Workflow

1. Check `PLAN.md` / `TECHNICAL_DOCUMENTATION.md` for the relevant requirement or decision.
2. Implement with tests; keep both locales working.
3. Run lint, typecheck, and tests before considering work done.
4. Content changes are data: add to `content/`, validate, seed — do not hardcode content in components.

## Boundaries

- Do not add dependencies without checking they fit the locked stack.
- Do not introduce runtime AI, vector search, or complex infra before Phase 4.
- Do not commit secrets. Use environment variables; document keys in `.env.example`.
- Do not publish unreviewed or rights-conflicting content.
