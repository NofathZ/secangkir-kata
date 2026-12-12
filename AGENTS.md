# AGENTS.md

Guidance for anyone — human or AI agent — working in this repository. Read [`PLAN.md`](./PLAN.md) for product scope and [`TECHNICAL_DOCUMENTATION.md`](./TECHNICAL_DOCUMENTATION.md) for architecture before making changes.

## Project state

Phase 1 (foundation) is scaffolded: Next.js App Router + TypeScript + Tailwind 4, next-intl (Indonesian only for now), Vitest, and CI. Content is JSON in `content/`, validated with Zod and read through `lib/data` — **there is no database**. See `docs/PROGRESS.md` for what's next.

## Stack

- Next.js (App Router) + TypeScript (strict)
- Content: JSON files in `content/` (no database)
- Search: in-memory keyword match + intent→topic mapping (no runtime AI)
- Tailwind CSS · next-intl (locale: `id` only for now)
- Tests: Vitest (unit/integration), Playwright (E2E)
- Hosting: Vercel

## Commands

Run these from the repository root. Prefer `workdir` over `cd`.

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Tests | `npm run test` |
| Tests (watch) | `npm run test:watch` |
| Validate content | `npm run validate:content` |
| Clear caches | `npm run clean:cache` |

Planned (Phase 2, not yet implemented): `npm run drafts:generate`.

CI (`.github/workflows/ci.yml`) runs lint, typecheck, test and build on every PR into `staging` or `master`; all four must pass before deploy. `.github/workflows/security.yml` runs a secret scan (gitleaks) and Semgrep, both blocking, plus a warn-only `npm audit`, on PRs and weekly. Dependabot (`.github/dependabot.yml`) opens weekly npm and GitHub Actions update PRs against `staging`. The Node version lives in `.nvmrc`. Releases: a PR into `master` must bump the version (package.json and lockfile) and add a dated `CHANGELOG.md` section, or CI's "Release version" check fails; the merge is tagged `vX.Y.Z` with a GitHub Release by `.github/workflows/release.yml`. Check locally with `node scripts/release.ts check <base package.json>`.

## Conventions

- **TypeScript strict.** No `any` without justification. Validate all external input with Zod.
- **No comments unless asked.** Code should read clearly on its own.
- **Indonesian first.** The site is Indonesian-only for now. User-facing strings live in `messages/id.json`; content has `translations.id` only. English is deferred until later.
- **Canonical taxonomy.** Topics use language-neutral keys; never create locale-specific topic keys.
- **No runtime AI.** LLM calls happen only in the build-time content pipeline.
- **Rights first.** Respect `rightsStatus`; never store verbatim text beyond the allowed cap. See `docs/CONTENT-GUIDELINES.md`.
- **Search is configurable.** Ranking weights and limits live in `lib/config`, not hardcoded.
- **Accessibility.** Semantic HTML, keyboard navigability, focus states, contrast targets (WCAG 2.1 AA).
- **Keep the reading experience calm.** No autoplay, no ads, no clutter. Optional audio is off by default.

## Where things live

- Pages: `app/[locale]/...` · API: `app/api/...`
- Shared components: `components/`
- Data access: `lib/data/` · Search logic: `lib/search/` · Validation: `lib/validation/`
- Content: `content/` · Pipeline scripts: `scripts/`
- Tests: `tests/{unit,integration,e2e}/`

## Workflow

1. Check `PLAN.md` / `TECHNICAL_DOCUMENTATION.md` for the relevant requirement or decision.
2. Implement with tests.
3. Run lint, typecheck, and tests before considering work done.
4. Content changes are data: add to `content/`, run `npm run validate:content` — do not hardcode content in components.

## Boundaries

- Do not add dependencies without checking they fit the locked stack.
- Do not introduce runtime AI, vector search, or complex infra before Phase 4.
- Do not commit secrets. Use environment variables; document keys in `.env.example`.
- Do not publish unreviewed or rights-conflicting content.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
