# TECHNICAL_DOCUMENTATION.md — Architecture

> Companion to `PLAN.md`. This describes **how the system is built** (architecture, data flow, module boundaries, environments). Product scope, requirements, and milestones live in `PLAN.md`.

---

## 1. Purpose & Scope

This document is the technical reference for the Contextual Reading Library. It covers system architecture, repository layout, data flow, search, i18n, the content pipeline, deployment, and cross-cutting concerns.

It assumes the locked decisions in `PLAN.md` Section 5 (Next.js, JSON content files instead of a database, bilingual, build-time AI-assist, Vercel hosting).

> **Implementation status (Phase 1):** the foundation is scaffolded and reads content from validated JSON files in `content/` through `lib/data`; there is no database. Sections about auth/user data describe Phase 3 targets — see `docs/PROGRESS.md` for what exists today and what is next.

## 2. System Context

Actors and external systems:

- **Readers** (EN/ID) — browse, search, read, and (Phase 3) save readings.
- **Author / Curator** — produces and reviews content locally.
- **LLM API** — used **only at authoring time** to draft content; never at runtime.
- **Platform** — Next.js app + JSON content bundled at build + static/CDN assets.

```mermaid
graph LR
  Reader[Reader EN/ID] -->|HTTPS| App[Next.js App on Vercel]
  Author[Author/Curator] -->|local scripts| Pipeline[Content Pipeline]
  Pipeline -->|draft prompt| LLM[LLM API]
  LLM -->|drafts| Pipeline
  Pipeline -->|reviewed JSON| Content[(content/*.json in repo)]
  App -->|read at build| Content
  App -->|assets| CDN[Static/CDN Assets]
```

Key property: **runtime never calls an LLM.** The app is deterministic and cheap; all AI work happens offline, before content is committed.

## 3. High-Level Architecture

Three logical layers plus a build-time pipeline:

```mermaid
graph TB
  subgraph Client
    Browser[Browser]
  end
  subgraph Vercel
    Next[Next.js App Router]
    RSC[Server Components / SSR / ISR]
    API[Route Handlers /api/*]
  end
  subgraph Data
    Loader[lib/data loader + Zod validation]
    Files[(content/*.json)]
  end
  subgraph BuildTime["Build-time (local/CI)"]
    Gen[generate-drafts.ts]
    Val[content validation]
  end

  Browser --> Next
  Next --> RSC
  Next --> API
  RSC --> Loader
  API --> Loader
  Loader --> Files
  Gen --> Val --> Files
```

- **Presentation/read path**: Server Components render reading and topic pages; heavy pages are static/ISR.
- **Search path**: client posts to `/api/search`; a search service runs layered matching and ranking.
- **Write path (Phase 3)**: authenticated route handlers for bookmarks and notes.
- **Content path**: offline pipeline → human review → validated JSON files in `content/`.

## 4. Technology Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js (App Router) + TypeScript | SSR/ISR for SEO + fast reading pages; one codebase |
| Styling | Tailwind CSS 4 with theme tokens in `app/globals.css`; fonts via `next/font` (Newsreader, Instrument Sans) | fast, consistent, typography-friendly |
| i18n | next-intl (or built-in dictionaries) | locale routing + message catalogs |
| Data | JSON files in `content/`, loaded by `lib/data` | small curated corpus, no infra, git is the audit trail |
| Search | In-memory keyword match + intent→topic mapping | keyword/tag-based, explainable, no runtime AI |
| Validation | Zod | shared schemas for API + content |
| Auth (Phase 3) | Auth.js (NextAuth) or similar | see `PLAN.md` Section 21 |
| Testing | Vitest, Playwright | unit/integration + E2E |
| Hosting | Vercel | low-ops, preview deployments |
| Observability | Vercel Analytics; Sentry optional | minimal, privacy-conscious |

## 5. Repository Layout

```
secangkir-kata/
├── app/                        # Next.js App Router
│   └── [locale]/
│       ├── page.tsx            # home
│       ├── search/page.tsx
│       ├── topics/page.tsx
│       ├── topics/[topic]/page.tsx
│       ├── readings/[slug]/page.tsx
│       ├── library/page.tsx    # Phase 3
│       ├── login/page.tsx      # Phase 3
│       ├── about/page.tsx      # includes #disclaimer and #privacy sections
│       └── disclaimer/page.tsx # redirects to /about#disclaimer
├── app/api/                    # route handlers
│   ├── search/route.ts
│   ├── readings/route.ts
│   ├── readings/[slug]/route.ts
│   ├── topics/route.ts
│   └── ...                     # Phase 3: bookmarks, notes, auth
├── components/                 # SearchBar, ReadingCard, TopicCard, TopicChip, SiteHeader/Footer, LocaleSwitcher
├── lib/
│   ├── data/                   # async accessors + JSON content loader
│   ├── domain/                 # shared types, locales
│   ├── search/                 # normalization, intent map, ranking
│   ├── validation/             # zod schemas (content; API later)
│   └── config/                 # ranking weights, limits
├── messages/                   # next-intl catalogs (en.json, id.json)
├── content/
│   ├── topics.json
│   ├── books.json
│   ├── readings/<slug>.json    # reviewed, published (EN + ID)
│   └── drafts/                 # pipeline output awaiting review (not loaded)
├── scripts/
│   └── generate-drafts.ts      # planned
├── public/                     # static assets (covers, future audio)
├── tests/{unit,integration,e2e}/
├── proxy.ts                    # locale detection/redirect (Next 16 middleware)
└── ...
```

## 6. Data Layer

Schema entities and relationships are defined in `PLAN.md` Section 10. Architecture notes:

- **Canonical vs localized split**: language-neutral fields (slug, type, rights, topic keys) sit beside a `translations` object keyed by `locale`. Enables consistent discovery + locale switching.
- **Loading**: `lib/data/load.ts` reads `content/` with `fs`, validates it with the Zod schemas in `lib/validation/content.ts` (schema, duplicates, book/topic references), and caches it in memory. Invalid content throws, so the build fails.
- **Stable interface**: pages and search only use the async accessors in `lib/data/index.ts`, so the storage can change later without touching them.
- **Relations** use slugs and keys (`bookSlug`, `topicKeys`) rather than ids.
- **Scale limit**: fine for hundreds of readings. Revisit a database if content outgrows that or needs non-developer editing.
- **Phase 3**: bookmarks and notes are per-user and need separate storage (localStorage or a small DB).

```mermaid
erDiagram
  Book ||--o{ BookTranslation : has
  Book ||--o{ Reading : contains
  Book }o--o{ Author : written_by
  Reading ||--o{ ReadingTranslation : localized_as
  Reading ||--o{ ReadingTopic : tagged
  Topic ||--o{ TopicTranslation : localized_as
  Topic ||--o{ ReadingTopic : groups
  User ||--o{ Bookmark : owns
  User ||--o{ Note : owns
  Reading ||--o{ Bookmark : bookmarked
  Reading ||--o{ Note : annotated
```

## 7. Content Pipeline Architecture

Offline, deterministic, human-in-the-loop. Detailed workflow in `PLAN.md` Section 12; architecture below.

```mermaid
graph LR
  A[books.json + notes] --> B[generate-drafts.ts]
  B -->|prompt| C[LLM API]
  C -->|drafts| D[content/drafts/]
  D --> E[Human review/edit]
  E --> F[content/readings/*.json]
  F --> G[Zod validation: tests + build]
  G -->|valid| H[Build + deploy]
  G -->|invalid| E
```

Principles:
- **Build-time only**: no runtime dependency on LLM.
- **Schema-gated**: Zod validation enforces schema, required locales, and slug/topic/book references (`npm run validate:content`, also run on every build). Rights and excerpt-length caps are planned.
- **Provenance**: each reading should record model, reviewer, timestamp (planned fields).
- **Rights-enforced**: refuses content whose verbatim length conflicts with `rightsStatus`.

## 8. Search Architecture

Layered, explainable, tunable. Strategy in `PLAN.md` Section 13.

```mermaid
graph TB
  Q[query + locale + filters] --> N[Normalize: case/diacritics/stopwords/length cap]
  N --> KW[Keyword match per locale]
  N --> MAP[Intent -> canonical topic keys]
  KW --> RANK[Ranking service]
  MAP --> RANK
  RANK -->|score| OUT[Ranked results]
  OUT --> FB{any results?}
  FB -->|no| Fallback[topic overlap -> curated set]
  FB -->|yes| RESP[Response]
  Fallback --> RESP
```

- **Module**: `lib/search/` exposes `search(query, opts): Result[]`.
- **Ranking config**: weights live in `lib/config` (not hardcoded): keyword, topic, and editorial weights.
- **Intent mapping**: per-locale synonym dictionary maps phrases to canonical topic keys (bridges free-text → tags without AI). Corpus is small, so in-memory ranking is acceptable.
- **Interface stability**: the search service signature stays the same when semantic search is added in Phase 4.

## 9. Internationalization (i18n) Architecture

- **Locale routing**: `/[locale]/...` with `proxy.ts` handling detection and redirect. Supported: `en`, `id`.
- **UI strings**: message catalogs in `messages/en.json` and `messages/id.json` via next-intl.
- **Content**: each reading file holds both locales under `translations`; both resolve the same entity, so switching preserves context.
- **Fallback**: missing translation renders the available locale with a "not yet translated" notice and is excluded from that locale's search results.
- **SEO**: localized metadata, `hreflang` alternates, locale-aware sitemap.

## 10. API Layer

Route handlers under `app/api/*`, JSON responses validated with Zod (contracts in `PLAN.md` Section 14).

- Reads prefer Server Components; the search API exists because search is interactive/client-driven.
- Consistent error shape: `{ error: { code, message } }`.
- Search returns `200` with empty results (not `404`) when nothing matches.
- Phase 3 mutations require an authenticated session.

## 11. Frontend Architecture

- **App Router** with `[locale]` segment; Server Components by default.
- **Rendering strategy**:
  - Home/topics/reading detail → static or ISR (rebuilt on deploy).
  - Search → dynamic, client fetch to `/api/search` with debounce.
  - Library/notes (Phase 3) → dynamic, session-aware.
- **Component boundaries** (see `PLAN.md` Section 15): `SearchBar`, `ResultCard`, `ReadingBody`, `TopicChip`, `TopicGrid`, `LocaleSwitcher`, `DisclaimerBanner`, `EmptyState`, `BookAttribution`, `BookmarkButton`, `NoteEditor`.
- **Accessibility first**: semantic landmarks, focus management, keyboard-navigable search, ARIA labels, contrast targets.
- **Reading layout**: single-column, typography-first, low-distraction; optional ambient audio lives here in the future (off by default).

## 12. Authentication & Authorization (Phase 3)

- **Provider**: per `PLAN.md` Section 21 (Auth.js magic link recommended).
- **Session**: server-side session; user identified for bookmarks/notes routes.
- **Authorization**: users may only read/write their own bookmarks and notes; notes are never public.
- **Data lifecycle**: account deletion cascades to bookmarks/notes; privacy policy documents this.

## 13. Deployment & Environments

```mermaid
graph LR
  Dev[Local dev] -->|push| GH[Git repo]
  GH -->|PR| Prev[Vercel Preview]
  GH -->|merge main| Prod[Vercel Production]
```

- **Environments**: Local → Preview (per PR) → Production.
- **Data**: content ships with the build; each content change is a commit and a redeploy.
- **Config/secrets**: environment variables via Vercel project settings; never committed. `.env.example` documents required keys (LLM key for local pipeline only, locale defaults, Phase 3 auth secrets).
- **CI gates**: lint, typecheck, unit, integration, content validation. Deploy blocked on red.

## 14. Cross-Cutting Concerns

### Security
- Zod validation at every boundary (API, content, env).
- Rate limiting on `/api/search` and auth routes.
- Standard security headers; no secrets in client bundle.
- Content is validated at build; user input (search queries) is normalized and length-capped.

### Performance
- SSR/ISR + CDN caching; image optimization for covers.
- p95 search < 500ms for MVP corpus.
- Reading pages LCP < 2.5s on 4G.

### Observability
- Vercel Analytics for traffic; Sentry (optional) for errors.
- Structured server logging on search and pipeline runs.

### Privacy
- Minimal PII; no third-party tracking beyond analytics.
- Phase 3: private notes stay user-scoped and deletable (storage decided then).

### Maintainability
- Single repo, typed end-to-end, shared Zod schemas between API and content pipeline.
- Ranking weights and limits centralized in config.
- Content changes are data, not code — content-only updates are a commit plus redeploy.

## 15. Testing Architecture

- **Unit (Vitest)**: search normalization/ranking, intent mapping, locale fallback, Zod schemas.
- **Integration**: route handlers against the real `content/` files.
- **Content QA**: content validation tests in CI (`npm run validate:content`).
- **E2E (Playwright)**: home → search → detail; topic browse; locale switch; (Phase 3) auth → bookmark → note.
- **Relevance fixtures**: curated query → expected slugs, asserting top-N hits.
- **Accessibility**: axe in component tests + manual audit of key pages.

## 16. Architecture Decision Records (ADRs)

Short log of key decisions and rationale. Full records can be added under `docs/adr/` later.

| ADR | Decision | Rationale | Revisit when |
| --- | --- | --- | --- |
| ADR-1 | Next.js full-stack | SSR/ISR for SEO + fast reading, one codebase for solo dev | scaling needs a separate API |
| ADR-2 | JSON files, no database (supersedes Postgres + Prisma) | ~50 hand-curated readings; zero infra, git audit trail, static builds; Supabase free-tier limits were a further nudge | corpus exceeds a few hundred readings, non-developers must edit content, or Phase 3 needs shared user data |
| ADR-3 | Canonical taxonomy + nested per-locale translations | consistent discovery across locales, clean fallback | adding more languages |
| ADR-4 | Build-time AI, runtime AI-free | cheap, auditable, deterministic | content volume makes manual review a bottleneck |
| ADR-5 | Keyword/tag search first | explainable, sufficient at ~50 readings | relevance proves insufficient (Phase 4) |
| ADR-6 | Auth deferred to Phase 3 | validate discovery before identity overhead | early demand for saving |

## 17. Open Technical Items

Mirrors `PLAN.md` Section 21 where technical: auth provider, Phase 3 user-data storage, rate-limit strategy, analytics/privacy posture. None block Phase 1 scaffolding.
