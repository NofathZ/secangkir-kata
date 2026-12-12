# PROGRESS.md — Handoff Notes

Working notes for resuming. Product scope is in `PLAN.md`; architecture in `TECHNICAL_DOCUMENTATION.md`.

## Current state

**Phase 1 (Foundation) is done.** Storage is JSON files (ADR-2 in `TECHNICAL_DOCUMENTATION.md`). The site is **Indonesian only** for now, named **Secangkir Kata** (working name, pending domain and trademark check). The repo and package are now `secangkir-kata`.

### Done

- Scaffold: **Next 16.5.0, React 19.3, TS 5, Tailwind 4, ESLint 9**. Deps: `next-intl`, `zod@4`, `vitest@5`.
- i18n: single locale `id`. `i18n/{routing,navigation,request}.ts`, `proxy.ts`, `messages/id.json`. English was removed on purpose; adding a locale later touches `lib/domain/locale.ts`, `messages/`, the content translations, and the search dictionaries.
- Content: `content/topics.json` (8 topics), `content/books.json` (4 Indonesian books), `content/readings/` (**empty on purpose**; the owner supplies quotes and readings are written from them).
- Validation: `lib/validation/content.ts` (Zod, duplicate and reference checks, `coverageWarnings`).
- Data seam: `lib/data/load.ts` (tolerates an empty readings folder), `lib/data/index.ts`.
- Search: `lib/config/search.ts`, `lib/search/{normalize,intent,index}.ts` (Indonesian keyword and intent-to-topic, no AI).
- UI: **Meadow** design (see `docs/design/`). Home, search, topics, topic detail, reading detail, about (with "catatan penting" at `#disclaimer` and `#privacy`), not-found. Fonts: Bricolage Grotesque (headings) and DM Sans (body). Logo: teacup with leaf steam (`components/LogoMark.tsx`, `app/icon.svg`).
- Page transition: a steam veil rises from the bottom and lifts away once the next page is ready (`components/PageTransition.tsx`). It is skipped for `prefers-reduced-motion`.
- Safeguarding: `docs/SAFEGUARDING.md`; crisis note points to Healing119 (119 ext 8).
- Tests: 12 passing. Search and content tests use `tests/unit/fixtures.ts` so they do not depend on published content.
- CI: `.github/workflows/ci.yml` (lint, typecheck, test, build as parallel jobs, on `master` and `staging`). Security: `.github/workflows/security.yml` (gitleaks and Semgrep blocking, `npm audit` warn-only; weekly too). Dependabot: `.github/dependabot.yml` (weekly, PRs against `staging`). Node version in `.nvmrc`. Release: CI "Release version" gate on PRs into `master` and `.github/workflows/release.yml` (tag + GitHub Release), rules in `scripts/release.ts`.
- **Verified:** lint, typecheck, 12/12 tests, `npm run build` (16 static pages). The design and the transition were not checked visually by the assistant.

### Gotcha notes

- Content is read with `fs` at build time, so pages that use it must stay server-side/static. Invalid content fails the build.
- Do not run a plain `npm install` to remove packages: it dropped platform-specific optional deps (rolldown, fsevents, lightningcss) from `package-lock.json`. The Prisma removal pruned the lockfile by hand; verify with `npm ci` after any dependency change.
- Next 16 uses `proxy.ts` instead of `middleware.ts`.
- Removed the scaffold's experimental `cacheComponents`/`partialPrefetching` flags to keep next-intl + dynamic `searchParams` friction-free.
- Next 16 `params`/`searchParams` are Promises (awaited everywhere).

## Next steps

### Content (Phase 2)
- [ ] The owner sends quotes daily; each becomes a reading, reviewed before it ships. Start with 3 to 5 samples.
- [ ] After the samples: settle the writing style and extend the schema (verbatim quote with page and a word cap, review status with reviewer and time) and show the quote on the reading page.
- [ ] Sensitive books (suicide, depression) follow `docs/SAFEGUARDING.md`.
- [ ] Aim for at least 2 readings per topic.
- [ ] Search relevance fixtures (query to expected slugs).
- [ ] A clearer search empty state while content is still thin ("bacaan masih disiapkan").

### Open items
- [x] Upgrade Next.js 16.4.2 to 16.5.0 (security advisory), done 2026-12-02.
- [ ] Check domain, social handles, app stores and trademark for "Secangkir Kata". (Repo and package already renamed to `secangkir-kata`.)
- [ ] PWA: manifest, PNG and apple icons.
- [ ] Verify book metadata still unknown: year of *Setelah Melompat, Aku Ingin Hidup*, link for *Anak Kantoran*.
- [ ] Confirm Healing119 operating hours before stating them in the UI.

### Later
- [ ] Phase 3: auth, bookmarks, notes (per-user storage; auth provider still open, `PLAN.md` section 21).
- [ ] Phase 4: evaluate search quality; optional semantic search.
- [ ] Phase 5: accessibility pass, E2E (Playwright), SEO (sitemap), deploy.
- [ ] A designed "Nilai kami" page (see `docs/design/boards/ValuesSticker.dc.html`).

## Useful commands

```
npm run dev               # dev server
npm run lint              # eslint
npm run typecheck         # tsc --noEmit
npm run test              # vitest run
npm run validate:content  # content schema/reference checks
npm run build             # next build
```
