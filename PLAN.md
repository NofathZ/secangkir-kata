# PLAN.md — Contextual Reading Library (Implementation Plan)

> Status: DRAFT v2 — implementation plan. Next step is to validate open decisions (Section 21) before coding.

---

## 1. Project Overview

Build a web application that helps people discover meaningful passages, ideas, and reflections from books based on their current life situations, emotions, and personal struggles.

The goal is not to replace books, but to help users find the right reading at the right moment without having to read an entire book first.

**Core principle:** Some words find us at the right time.

### 1.1 Origin & Focus

This started as a personal project. After a first heartbreak, reading gave a feeling of being held — and the wish is to give other people that same warmth and steadiness, to help them keep going whatever they are facing.

Scope is intentionally broad, covering **self-improvement themes across life situations**: heartbreak and rejection, grief and loss, difficult family relationships, career setbacks and failure, loneliness, anxiety, guilt, self-acceptance, and transitions. Heartbreak is the origin, not the boundary.

The emotional bar for every page: the reader should leave feeling **steadier and a little more hopeful** — held, not lectured.

## 2. Problem Statement

People often encounter valuable ideas in books before they have the life experience to understand them.

Later, when facing a relevant situation, they may forget the book, struggle to find the passage again, or not know where to look.

This application connects users with relevant reading based on what they are experiencing now.

## 3. Target Users

People seeking perspective, comfort, or understanding during different life situations, including:

- Breakups, rejection, grief, and letting go.
- Guilt, regret, and self-acceptance.
- Career uncertainty, setbacks, and personal growth.
- Loneliness, anxiety, and difficult emotions.
- Difficult family relationships and conflicts.
- Relationships and life transitions.
- General self-improvement and staying motivated through hard times.

## 4. Product Principles

- Relevance over quantity.
- Context over isolated quotes.
- Empathy over preachiness.
- Respect the original author's meaning and intellectual property.
- Keep the experience simple, calm, and distraction-free.
- Help the reader feel steadier and more hopeful — warm and human, never preachy or judgmental.
- Avoid presenting the app as a substitute for professional mental health support.

## 5. Locked Decisions (MVP)

These were agreed before planning and are treated as fixed for the MVP:

| Area | Decision |
| --- | --- |
| Framework | Next.js (App Router) + TypeScript |
| Data store | JSON files in `content/`, validated with Zod and read at build time (no database in MVP) |
| Search | Keyword/tag-based, in-memory over the JSON corpus, no vector search in MVP |
| Content source | AI-assisted drafts, then **manual human review** before publish |
| Content pipeline | Local/build-time scripts → reviewed JSON files → validated at build (no AI at runtime) |
| Languages | Bilingual EN + ID from day one |
| Bilingual model | Parallel localized content + canonical (language-neutral) taxonomy |
| Auth | Phase 3. Anonymous browse/search in Phase 1–2 |
| Hosting | Vercel (static/SSG) |
| Content scale (MVP) | ~10 books, ~50 readings, each in EN + ID |

## 6. Functional Requirements

Prioritized as MoSCoW.

### Must have (MVP)

- FR-1 **Contextual search**: user types a free-text description of a situation/feeling in EN or ID; app returns a ranked list of relevant readings.
- FR-2 **Reading discovery list**: results show title, book, author, topics, and a short "why this may be relevant" snippet.
- FR-3 **Reading detail page**: passage/summary/reflection, context, source attribution, topic links, and a link to obtain the original book when available.
- FR-4 **Browse by topic**: curated canonical taxonomy browsable per locale (situations, emotions, themes).
- FR-5 **Locale switch**: user can switch EN/ID; the same reading is presented in the chosen language.
- FR-6 **Content pipeline**: generate AI drafts, human review, schema-validated JSON content.
- FR-7 **Rights/provenance metadata**: every reading records rights status and generation/review provenance.

### Should have

- FR-8 **Search refinements**: topic filters and sort options on the results page.
- FR-9 **SEO**: localized metadata, sitemap, hreflang.
- FR-10 **Disclaimers**: mental-health disclaimer and about/privacy pages.

### Could have (Phase 3+)

- FR-11 **Auth** and account.
- FR-12 **Bookmarks** (personal library).
- FR-13 **Private notes/reflections**.
- FR-14 **Revisit saved readings**.

### Won't have (MVP non-goals)

- Monetization/subscriptions, social feeds/profiles, complex recommendations, AI-generated therapeutic advice, full digitization of copyrighted books, large-scale ingestion.

## 7. Non-Functional Requirements

- **Performance**: reading detail LCP < 2.5s on 4G; reading pages statically generated/ISR; search API p95 < 500ms for the MVP corpus.
- **Accessibility**: target WCAG 2.1 AA (see Open Decisions 21).
- **Security**: input validation (Zod) on all inputs; rate-limit search; OWASP Top 10 hygiene; no secrets in client.
- **Privacy**: collect minimal PII; support account/data deletion; no third-party tracking beyond analytics.
- **SEO/i18n**: correct `lang`, `hreflang`, localized titles/descriptions.
- **Maintainability**: single repo, typed end-to-end, lint + typecheck + tests in CI.
- **Observability**: Vercel analytics; optional Sentry for errors.
- **Reliability**: content is validated on every build; invalid content fails the build.

## 8. User Stories & Acceptance Criteria

### US-1 — Contextual search (Must)
_As someone going through a hard time, I want to describe my situation in my own words so I can find relevant reading without knowing a book title._

Acceptance criteria:
- Given a free-text query in EN or ID, the results page returns ≥1 reading when the corpus has a topical match.
- Results are ordered by a documented relevance score (Section 13).
- Each result shows book title, author, and localized topic labels.
- Empty/gibberish query returns an empathetic empty state, not an error.
- Query is validated and length-capped; requests are rate-limited.

### US-2 — Reading detail (Must)
_As a user, I want to read the passage/reflection with its context and source so I can trust it and find the book._

Acceptance criteria:
- Page shows: title, book, author, rights status, topics, the content, and "why relevant" context.
- Link to obtain the original book is shown when metadata exists.
- Page is server-rendered with localized metadata and canonical URL.
- Mental-health disclaimer is reachable from the page.

### US-3 — Browse by topic (Must)
_As a user, I want to explore curated categories so I can discover reading without typing a query._

Acceptance criteria:
- Topic index lists canonical topics with localized labels grouped by type.
- Topic page lists readings tagged to it, localized.
- Taxonomy is consistent across locales (same canonical `key`).

### US-4 — Locale switch (Must)
_As a bilingual user, I want to read in my preferred language._

Acceptance criteria:
- Cookie/route-based locale; `/en/...` and `/id/...` both resolve the same underlying reading.
- Switching locale preserves the current reading/topic.
- Missing translation falls back gracefully (flagged, not blank).

### US-5 — Save & notes (Should, Phase 3)
_As a returning user, I want to save readings and write private reflections._

Acceptance criteria:
- Authenticated user can bookmark a reading and add/edit/delete a private note.
- Library lists saved readings; empty state handled.
- Notes are private (never exposed publicly) and deletable with the account.

## 9. Information Architecture & UX Flows

Routes (locale-prefixed):

```
/[locale]                    Home: search entry + featured topics
/[locale]/search?q=          Search results
/[locale]/topics             Topic index
/[locale]/topics/[topic]     Readings for a topic
/[locale]/readings/[slug]    Reading detail
/[locale]/library            Saved readings (auth, Phase 3)
/[locale]/login              Sign in (Phase 3)
/[locale]/about              About, plus #disclaimer (mental-health disclaimer + resources) and #privacy sections
/[locale]/disclaimer         Redirects to /about#disclaimer
```

Primary flow:
`Home → describe situation → Search results → Reading detail → (Phase 3) Save/note`.
Secondary flow: `Home → Topics → Topic page → Reading detail`.

Design direction: calm, low-distraction, generous whitespace, readable typography, single-column reading layout, no autoplay/ads.

Visual design (implemented in Phase 1): soft sage ground, deep teal accent, a warm amber panel reserved for "why this may help", Newsreader (serif) for headings and reading text, Instrument Sans for UI. Tokens live in `app/globals.css`. Search results support a topic filter; a sort control is deferred until readings carry dates. Save/Note controls appear only in Phase 3.

## 10. Data Model & Schema

Content is stored as JSON files (`content/topics.json`, `content/books.json`, `content/readings/<slug>.json`) and validated by the Zod schemas in `lib/validation/content.ts`. The entities below are the logical model; canonical entities are language-neutral and localized text lives under a `translations` object keyed by `locale`. Database-style fields (`id`, timestamps, join tables) are not stored; relations use slugs/keys (`bookSlug`, `topicKeys`). User tables (Phase 3) are the only part that would need real storage.

### Enums
- `Locale` = `en | id`
- `ReadingType` = `quote | summary | reflection | interpretation`
- `RightsStatus` = `public_domain | licensed | fair_use_excerpt | original_interpretation`
- `ContentStatus` = `draft | reviewed | published | archived`
- `TopicType` = `situation | emotion | theme | life_stage`

### Author
- `id`, `slug`, `name`, `birthYear?`, `deathYear?`, `createdAt`, `updatedAt`
- `translations: AuthorTranslation[]` (bio)

### Book
- `id`, `slug`, `primaryTitle`, `originalLanguage`, `firstPublishedYear?`, `isbn?`, `publisher?`, `coverImageUrl?`
- `authors: BookAuthor[]`
- `translations: BookTranslation[]` (localized title/description)
- `affiliateLinks: AffiliateLink[]` (per locale/store)

### BookTranslation
- `bookId`, `locale`, `title`, `description`, unique(`bookId`,`locale`)

### AuthorTranslation
- `authorId`, `locale`, `bio`, unique(`authorId`,`locale`)

### Reading
- `id`, `slug`, `bookId`, `type`, `sourceLocation?` (page/chapter), `rightsStatus`, `status`, `relevanceWeight` (editorial 0–100), `publishedAt?`
- Provenance: `generatedByModel?`, `reviewedBy?`, `reviewedAt?`, `sourceExcerptProvided: boolean`
- `createdAt`, `updatedAt`
- Relations: `translations: ReadingTranslation[]`, `topics: ReadingTopic[]`

### ReadingTranslation (the localized content)
- `readingId`, `locale`, `title`, `summary`, `reflection`, `whyRelevant`, `seoTitle?`, `seoDescription?`
- unique(`readingId`,`locale`)
- Full-text index per locale (see Section 13)

### Topic (canonical, language-neutral)
- `id`, `key` (neutral slug e.g. `breakup`, `grief`, `career-uncertainty`), `type`, `parentId?`, `sortOrder`
- `translations: TopicTranslation[]`

### TopicTranslation
- `topicId`, `locale`, `label`, `description?`, unique(`topicId`,`locale`)

### ReadingTopic
- `readingId`, `topicId`, `weight` (0–1), primary(`readingId`,`topicId`)

### User (Phase 3)
- `id`, `email` (unique), `name?`, `createdAt`, `deletedAt?`
- `bookmarks: Bookmark[]`, `notes: Note[]`

### Bookmark (Phase 3)
- `id`, `userId`, `readingId`, `locale`, `createdAt`, unique(`userId`,`readingId`)

### Note (Phase 3)
- `id`, `userId`, `readingId`, `body`, `createdAt`, `updatedAt`

### ContentFileProvenance (pipeline audit, optional table or sidecar JSON)
- Records source file, model, reviewer, timestamp, checksum for each published reading.

Uniqueness (enforced by the validator):
- `Reading.slug`, `Book.slug`, and `Topic.key` are unique; references must resolve.
- `ReadingTopic(topicId)`, `ReadingTopic(readingId)`.

## 11. Content Model & Bilingual Taxonomy

- **Canonical taxonomy**: topics identified by a neutral `key`. Same key links EN and ID. Labels/descriptions are translated.
- **Parallel content**: each Reading has one `ReadingTranslation` per locale, sharing the same `Reading` row, topics, and provenance. This keeps discovery consistent and lets locale switch resolve the same passage.
- **Fallback**: if a locale translation is missing, render the other locale with a "not yet translated" notice and exclude it from that locale's search index until translated.
- **Rights-first**: `rightsStatus` governs how much verbatim text is stored. Original summaries/interpretations are preferred; verbatim excerpts only when `public_domain` or `fair_use_excerpt` and length-capped.
- **Seed taxonomy (starter set, theme clusters)**: heartbreak/rejection, grief/loss, letting go, guilt/regret, self-acceptance, self-worth, anxiety, loneliness, career-setback, growth/motivation, family-conflict, relationships, transitions, purpose/meaning.
- **Coverage rule**: aim for a minimum number of readings per topic (e.g. ≥2) so broad themes do not return empty results; mark thin topics as "still growing" rather than hiding them.

## 12. Content Pipeline (AI-assisted, build-time)

Goals: produce high-quality bilingual drafts fast, keep a human in the loop, keep runtime AI-free and auditable.

Layout:

```
content/
  topics.json
  books.json
  readings/<reading-slug>.json   # reviewed, published (EN + ID in one file)
  drafts/                        # pipeline output awaiting review (not loaded by the app)
scripts/
  generate-drafts.ts             # LLM drafts from book metadata + user-provided excerpt/notes (planned)
lib/validation/content.ts        # Zod schemas, referential checks, coverage warnings
`npm run validate:content`       # runs the content validation tests
```

Workflow:
1. Author adds the book to `books.json` and (optionally) a short excerpt or bullet notes per reading.
2. `generate-drafts.ts` calls an LLM (provider via env) to produce EN draft (`summary`, `reflection`, `whyRelevant`, `title`) and ID translation, plus suggested canonical topics. Output → `content/drafts/`.
3. Human reviews/edits drafts, fixes topics, sets `rightsStatus` and `relevanceWeight`, moves the file to `content/readings/`.
4. Validation enforces schema, required locales, topic/book references, and (planned) rights constraints and excerpt length caps. It runs in tests and when content is loaded at build, so invalid content fails the build.

Guardrails:
- Prompt instructs: no fabricated quotes, no long verbatim text, paraphrase original ideas, attribute clearly.
- Pipeline refuses to publish if `rightsStatus` conflicts with stored verbatim length.
- Provenance (`generatedByModel`, `reviewedBy`, `reviewedAt`) persisted for every reading.

## 13. Search Strategy

MVP = keyword/tag-based, deterministic, explainable (no embeddings).

Layers:
1. **Normalization**: lowercase, diacritic-fold, trim, collapse whitespace; strip stopwords per locale; cap query length.
2. **Keyword match**: in-memory token matching over title/summary/reflection per locale, with per-locale stopword handling (EN and ID).
3. **Fuzzy**: (planned) typo tolerance, e.g. a small prebuilt index such as MiniSearch, if the corpus outgrows plain matching.
4. **Intent → taxonomy mapping**: a per-locale synonym dictionary maps common situation phrases (e.g. "putus cinta", "can't move on", "burnout") to canonical topic keys. This bridges free-text to tags without runtime AI.
5. **Ranking** (documented, tunable):
   weighted sum of keyword match, topic overlap, and editorial `relevanceWeight`, with weights in `lib/config/search.ts`; corpus is small (~50 readings) so in-app ranking is acceptable.
6. **Filters**: topic, reading type, book; sort by relevance or recency.
7. **Fallback**: if FTS yields nothing, fall back to topic-overlap + trgm results, then to a curated "you might find comfort in" set.

Relevance validation: curated query→expected-reading test set (see Section 17) to guard regressions.

Future (Phase 4): embeddings (e.g. a prebuilt vector index, or pgvector if a database is introduced by then) for semantic search; keep the same ranking interface.

## 14. API Contracts

Prefer Server Components for reads; route handlers for the search API and Phase 3 mutations. All responses JSON, validated with Zod.

- `GET /api/search?q=&locale=&topics=&type=&sort=&page=`
  → `{ query, locale, total, results: [{ slug, title, bookTitle, authorName, topics:[{key,label}], whyRelevant, score }] }`
- `GET /api/readings?locale=&topics=&page=`
  → paginated reading summaries.
- `GET /api/readings/[slug]?locale=`
  → `{ slug, locale, title, book, author, rightsStatus, type, topics, content:{summary,reflection,whyRelevant}, links }`
- `GET /api/topics?locale=`
  → `{ groups: { type, topics: [{key,label,description,count}] } }`
- `GET /api/topics/[key]?locale=`
  → topic detail + readings.
- Phase 3 (authenticated): `POST/DELETE /api/bookmarks`, `GET /api/bookmarks`, `CRUD /api/notes`, auth routes.

Errors: consistent shape `{ error: { code, message } }`; standard HTTP codes; search returns `200` with empty results for no match.

## 15. Frontend Page Structure & i18n

- App Router with `[locale]` segment; a proxy layer handles locale detection and redirect.
- i18n library: `next-intl` (recommended) for messages, or built-in dictionaries. Locale in route + cookie.
- Components: `SearchBar`, `ResultCard`, `ReadingBody`, `TopicChip`, `TopicGrid`, `LocaleSwitcher`, `DisclaimerBanner`, `EmptyState`, `BookAttribution`, `BookmarkButton` (Phase 3), `NoteEditor` (Phase 3).
- Rendering: reading/topic pages SSG/ISR; search results dynamic (client fetch to `/api/search` with debounce).
- Styling: Tailwind CSS; typography-first reading layout; light/dark optional later.
- Accessibility baked into components: semantic landmarks, focus states, keyboard-navigable search, ARIA labels, sufficient contrast.

## 16. Architecture & Tech Trade-offs

- **Next.js full-stack**: one codebase, SSR/SSG for SEO and fast reading pages, API via route handlers. Trade-off: framework coupling, coupling to Next.js conventions.
- **JSON files instead of a database**: the corpus is small (~50 readings), curated by hand, and changes only through review, so files give zero infra, git history as the audit trail, and static builds. Trade-offs: every content change needs a redeploy; no relational integrity beyond what the validator checks; no SQL full-text search; Phase 3 user data (bookmarks/notes) needs separate storage (localStorage or a small DB then). Revisit if the corpus grows past a few hundred readings or content needs non-developer editing.
- **Per-locale translations nested in one record**: each reading file holds `en` and `id` side by side, so locale switch and fallback resolve the same entity. Trade-off: both locales are edited together — fine at MVP scale.
- **No runtime AI**: deterministic, cheap, auditable; AI used only at authoring time.
- **Keyword/tag search first**: explainable and sufficient for ~50 readings; semantic search deferred to Phase 4 behind the same interface.

## 17. Testing Strategy

- **Unit (Vitest)**: ranking/scoring, query normalization, intent→topic mapping, locale fallback, Zod schemas.
- **Integration**: route handlers against the real `content/` files; content validation tests.
- **Content QA**: `validate-content.ts` in CI — schema, required locales, rights/excerpt length, broken book links.
- **E2E (Playwright)**: home → search → reading detail; topic browse; locale switch; (Phase 3) sign-in → bookmark → note.
- **Search relevance**: curated `query → expected reading slugs` fixture; assert expected items appear in top-N.
- **Accessibility**: `axe` in component tests + manual audit on key pages.
- CI gates: lint, typecheck, unit, integration, content validation.

## 18. Development Milestones

### Phase 1 — Foundation
- Repo scaffolding (Next.js + TS + Tailwind), lint/format/CI, env config.
- Finalize content model, taxonomy, page skeletons, design tokens.
- Deliverable: app builds, `/en` and `/id` render placeholder pages, content loads from JSON.
- DoD: CI green (lint, typecheck, build); content validates on a fresh checkout.

### Phase 2 — Content & Discovery
- Content pipeline (`generate-drafts` → human review → validated JSON in `content/`).
- Author ~10 books / ~50 readings (EN+ID), reviewed and validated.
- Search API + normalization + intent mapping + ranking; topic index & topic pages; reading detail page.
- Deliverable: usable EN/ID search + browse + detail with real content.
- DoD: functional requirements FR-1..FR-7 satisfied; search relevance fixtures pass; reading page meets perf budget.

### Phase 3 — Personal Library
- Auth (provider per Open Decisions 21), bookmarks, notes, library page.
- Deliverable: authenticated save/note/revisit.
- DoD: US-5 acceptance criteria pass; privacy/data-deletion path documented and tested.

### Phase 4 — Search Improvement
- Evaluate keyword search against real queries; prototype semantic search behind the same ranking interface; ship only if measurably better.
- Deliverable: decision doc + optional semantic search.

### Phase 5 — Polish & Release
- Accessibility audit to target level, responsive QA, error/empty states, SEO (sitemap, hreflang), docs, production deploy + monitoring.
- Deliverable: public MVP release.

## 19. Risks & Dependencies

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Copyright / rights misuse | Legal | Rights-first content model; paraphrase by default; length caps; validation gate |
| LLM hallucinated quotes/sources | Trust | Human review mandatory; no fabricated quotes; provenance stored |
| Bilingual translation drift | UX | Canonical taxonomy; shared topics; review checklist; fallback notice |
| Search relevance poor in ID | Core value | Intent→topic dictionary; trgm; curated relevance fixtures; Phase 4 semantic option |
| Scope creep | Delay | Strict MVP non-goals; phase gates |
| Content outgrows JSON files | Scale | Revisit a database past a few hundred readings; data access stays behind `lib/data` |
| Solo-dev bandwidth | Delivery | Small corpus, automated validation, minimal infra |

Dependencies: LLM API access (authoring only), Vercel.

## 20. Definition of Done (per feature)

A feature is done when: acceptance criteria pass; unit/integration tests added and green; lint + typecheck pass; a11y checks pass; no secrets committed; docs/README updated where relevant; works in both locales; deployed to preview.

MVP overall DoD: users can describe a situation in their own words (EN/ID), discover relevant reading without knowing a title, understand context/source, and (Phase 3) save and revisit readings — validated through relevance fixtures, E2E tests, and accessibility/perf budgets.

## 21. Open Decisions (to confirm before build)

1. **Auth provider**: email magic link (Auth.js/NextAuth + email provider) vs OAuth (Google) vs Supabase Auth. Recommendation: Auth.js magic link for low friction. Phase 3 will also need user storage (see Section 16).
2. **Accessibility target**: WCAG 2.1 AA confirmed? Any stricter requirement?
3. **Relevance metric for success**: define a numeric bar (e.g. expected reading in top-3 for ≥80% of curated queries).
4. **LLM provider/model** for the authoring pipeline and the allowed spend.
5. ~~**DB host**: Neon vs Supabase.~~ Resolved: no database for the MVP; content is JSON files.
6. **Analytics/privacy posture**: Vercel Analytics only, or none in MVP?
7. **Verbatim excerpt policy**: max characters allowed for `fair_use_excerpt`.

## 22. Parking Lot (future, not MVP)

Ideas noted for later — deliberately out of MVP scope:

- **Chapter/page hierarchy**: group readings into multi-page chapters, sourced from a book or from original writing (`sourceKind: book | original`). Schema is designed so this can be added as a layer without a rewrite.
- **Monetization (later)**: affiliate links to obtain books; premium original writing/subscription. Kept out of the MVP; `AffiliateLink` stays in the schema so it is ready.
- **Rights framework tiers**: public domain → original → short attributed quote with commentary → licensed content. Already reflected in `rightsStatus`; refine when/if monetization begins.
- **Original writing as first-class content**: personal essays from the author as a distinctive, fully-owned content pillar.
- **Ambient audio / instrumental soundtrack**: an optional instrumental track that plays during key parts of a reading to deepen the emotional tone (inspired by Webtoon chapters with background music). Guardrails: must be user-initiated (browser autoplay rules), **off by default**, easily muted, preference remembered, and never required to read. Music must be royalty-free / CC0 / public-domain / original / licensed — never arbitrary tracks. Schema can carry a nullable `backgroundTrackId` on Reading/Chapter when this is built.

