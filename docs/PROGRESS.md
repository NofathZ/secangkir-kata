# PROGRESS.md — Handoff Notes

Working notes for resuming. Product scope is in `PLAN.md`; architecture in `TECHNICAL_DOCUMENTATION.md`.

## Current state

**Phase 1 (Foundation) — done and committed (`717d7a2`).** Storage then switched from the planned Postgres + Prisma to **JSON files** (see ADR-2 in `TECHNICAL_DOCUMENTATION.md`). That change is uncommitted until you commit it.

### Done

- Scaffold (Next.js `create-next-app`, stable): **Next 16.4.2, React 19.3, TS 5, Tailwind 4, ESLint 9**.
- Deps: `next-intl@4.14.9`, `zod@4`, `vitest@5`, `@types/node@^24`.
- i18n wired: `i18n/{routing,navigation,request}.ts`, `proxy.ts`, `messages/{en,id}.json`, `app/[locale]/layout.tsx`.
- Content: `content/topics.json` (8 topics), `content/books.json` (4 books), `content/readings/<slug>.json` (6 readings, EN+ID). Readings reference books by `bookSlug` and topics by `topicKeys`.
- Validation: `lib/validation/content.ts` (Zod schemas, duplicate and reference checks, `coverageWarnings`).
- Data seam: `lib/data/load.ts` reads and validates `content/` (cached); `lib/data/index.ts` keeps the async accessors the pages use.
- Search: `lib/config/search.ts`, `lib/search/{normalize,intent,index}.ts` (keyword/tag + intent→topic mapping, no AI).
- UI (restyled to the approved design, Claude design canvas "Words When Design"): home, search (with topic filter), topics index ("still growing" labels), topic detail, reading detail (related readings), about (with `#disclaimer` and `#privacy` sections), not-found; `/disclaimer` redirects to `/about#disclaimer`. Components: `SearchBar` (hero/inline), `ReadingCard`, `TopicCard`, `TopicChip`, `SiteHeader`, `SiteFooter`, `LocaleSwitcher`. Theme tokens and fonts (Newsreader + Instrument Sans) live in `app/globals.css` and the locale layout.
- Design left out on purpose: sort control on search (no date data yet) and the disabled Save/Note buttons (Phase 3).
- Tests: `tests/unit/search.test.ts` and `tests/unit/content.test.ts` (13 passing). `npm run validate:content` runs the content tests.
- CI: `.github/workflows/ci.yml` (lint, typecheck, test, build).
- **Verified:** lint clean, typecheck clean, 13/13 tests, `npm run build` → 41 static pages.

### Gotcha notes

- Content is read with `fs` at build time, so pages that use it must stay server-side/static. Invalid content fails the build.
- Do not run a plain `npm install` to remove packages: it dropped platform-specific optional deps (rolldown, fsevents, lightningcss) from `package-lock.json`. The Prisma removal pruned the lockfile by hand; verify with `npm ci` after any dependency change.
- Next 16 uses `proxy.ts` instead of `middleware.ts`.
- Removed the scaffold's experimental `cacheComponents`/`partialPrefetching` flags to keep next-intl + dynamic `searchParams` friction-free.
- Next 16 `params`/`searchParams` are Promises (awaited everywhere).

## Next steps

### Phase 2 — Content
- [ ] Grow the corpus toward ~10 books / ~50 readings; `npm run validate:content` warns on topics with fewer than 2 readings (currently several).
- [ ] `scripts/generate-drafts.ts`: LLM drafts into `content/drafts/` for human review (build-time only).
- [ ] Extend validation with rights/excerpt-length checks and provenance fields.
- [ ] Search relevance fixtures (query → expected slugs).
- [ ] If typo tolerance is needed, add a small prebuilt index (e.g. MiniSearch).

### Later
- [ ] Phase 3: auth + bookmarks + notes. Needs per-user storage (localStorage or a small DB); open: auth provider (`PLAN.md` §21).
- [ ] Phase 4: evaluate search quality; optional semantic search.
- [ ] Phase 5: accessibility pass, E2E (Playwright), SEO (sitemap/hreflang), deploy.
- [ ] Add `docs/SAFEGUARDING.md` before public launch.

## Useful commands

```
npm run dev               # dev server
npm run lint              # eslint
npm run typecheck         # tsc --noEmit
npm run test              # vitest run
npm run validate:content  # content schema/reference checks
npm run build             # next build
```
