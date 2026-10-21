# PROGRESS.md — Handoff Notes

Working notes for resuming. Product scope is in `PLAN.md`; architecture in `TECHNICAL_DOCUMENTATION.md`.

## Current state

**Phase 1 (Foundation) — scaffolded and verified locally.** Not committed yet.

### Done

- Docs committed and pushed to `origin/master` (commit `bf89cfc`).
- Scaffold (Next.js `create-next-app`, stable): **Next 16.4.2, React 19.3, TS 5, Tailwind 4, ESLint 9**.
- Deps installed: `next-intl@4.14.9`, `zod@4`, `@prisma/client@6.19.3` + `prisma@6.19.3`, `vitest@5`, `@types/node@^24`.
- `package.json` renamed to `words-when` with scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:watch`, `prisma:generate`, `prisma:migrate`, `prisma:deploy`.
- i18n wired: `i18n/{routing,navigation,request}.ts`, `proxy.ts`, `messages/{en,id}.json`, `app/[locale]/layout.tsx`.
- Mock data: `mock/{topics,readings,index}.ts` (8 topics, 6 readings, EN+ID).
- Data seam: `lib/data/index.ts` (async accessors — swap to Prisma later).
- Search: `lib/config/search.ts`, `lib/search/{normalize,intent,index}.ts` (keyword/tag + intent→topic mapping, no AI).
- UI: home, search, topics index, topic detail, reading detail, disclaimer, not-found; components `SearchBar`, `ReadingCard`, `TopicChip`, `SiteHeader`, `SiteFooter`, `LocaleSwitcher`.
- Prisma schema skeleton at `prisma/schema.prisma` (validated; **no DB connection**).
- Tests: `tests/unit/search.test.ts` (9 passing) + `vitest.config.mts`.
- CI: `.github/workflows/ci.yml` (lint, typecheck, test, build).
- **Verified:** `npm run lint` clean, `npm run typecheck` clean, `npm run test` 9/9, `npm run build` → 39 static pages (`/en`, `/id`, topics, readings).

### Gotcha notes

- **Prisma 7 rejected.** v7 moves the datasource URL into `prisma.config.ts` and requires driver adapters. Pinned to **Prisma 6** for a simple, DB-less skeleton. Revisit when adding the DB.
- Next 16 uses `proxy.ts` instead of `middleware.ts` (doing so avoids a deprecation warning).
- Removed the scaffold's experimental `cacheComponents`/`partialPrefetching` flags to keep next-intl + dynamic `searchParams` friction-free.
- `prisma validate` needs `DATABASE_URL`; a local `.env` (gitignored) holds a placeholder. `.env.example` is the committed reference.
- Next 16 `params`/`searchParams` are Promises (awaited everywhere).

## Next steps

### Phase 2 — Content & real data
- [ ] Real Postgres (Neon/Supabase) + first migration + seed.
- [ ] Content pipeline: `scripts/generate-drafts.ts`, `scripts/validate-content.ts`, `scripts/seed.ts` (Zod-validated, idempotent).
- [ ] Swap `lib/data` from `mock/` to Prisma behind the same async interface.
- [ ] Postgres FTS (`tsvector`) migrations + `pg_trgm`; move ranking to SQL.
- [ ] Grow the curated corpus; ensure ≥2 readings per topic (coverage rule).

### Later
- [ ] Phase 3: auth + bookmarks + notes (open: auth provider — `PLAN.md` §21).
- [ ] Phase 4: evaluate search quality; optional pgvector semantic search.
- [ ] Phase 5: accessibility pass, E2E (Playwright), SEO (sitemap/hreflang), deploy.
- [ ] Add `docs/SAFEGUARDING.md` before public launch.

## Useful commands

```
npm run dev            # dev server
npm run lint           # eslint
npm run typecheck      # tsc --noEmit
npm run test           # vitest run
npm run build          # next build
npx prisma validate    # schema check (needs DATABASE_URL)
```
