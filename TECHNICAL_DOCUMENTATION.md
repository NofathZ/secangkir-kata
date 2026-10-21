# TECHNICAL_DOCUMENTATION.md — Architecture

> Companion to `PLAN.md`. This describes **how the system is built** (architecture, data flow, module boundaries, environments). Product scope, requirements, and milestones live in `PLAN.md`.

---

## 1. Purpose & Scope

This document is the technical reference for the Contextual Reading Library. It covers system architecture, repository layout, data flow, search, i18n, the content pipeline, deployment, and cross-cutting concerns.

It assumes the locked decisions in `PLAN.md` Section 5 (Next.js + Postgres + Prisma, bilingual, build-time AI-assist, Vercel hosting).

> **Implementation status (Phase 1):** the foundation is scaffolded and runs on `mock/` data through `lib/data`; there is no database connection yet. This document describes the target architecture — see `docs/PROGRESS.md` for what exists today and what is next.

## 2. System Context

Actors and external systems:

- **Readers** (EN/ID) — browse, search, read, and (Phase 3) save readings.
- **Author / Curator** — produces and reviews content locally.
- **LLM API** — used **only at authoring time** to draft content; never at runtime.
- **Platform** — Next.js app + managed Postgres + static/CDN assets.

```mermaid
graph LR
  Reader[Reader EN/ID] -->|HTTPS| App[Next.js App on Vercel]
  Author[Author/Curator] -->|local scripts| Pipeline[Content Pipeline]
  Pipeline -->|draft prompt| LLM[LLM API]
  LLM -->|drafts| Pipeline
  Pipeline -->|reviewed content| DB[(PostgreSQL)]
  App -->|Prisma| DB
  App -->|assets| CDN[Static/CDN Assets]
```

Key property: **runtime never calls an LLM.** The app is deterministic and cheap; all AI work happens offline before seeding.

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
    Prisma[Prisma Client]
    PG[(PostgreSQL)]
  end
  subgraph BuildTime["Build-time (local/CI)"]
    Gen[generate-drafts.ts]
    Val[validate-content.ts]
    Seed[seed.ts]
  end

  Browser --> Next
  Next --> RSC
  Next --> API
  RSC --> Prisma
  API --> Prisma
  Prisma --> PG
  Seed --> Prisma
  Gen --> Val --> Seed
```

- **Presentation/read path**: Server Components render reading and topic pages; heavy pages are static/ISR.
- **Search path**: client posts to `/api/search`; a search service runs layered matching and ranking.
- **Write path (Phase 3)**: authenticated route handlers for bookmarks and notes.
- **Content path**: offline pipeline → validated files → idempotent seed → Postgres.

## 4. Technology Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js (App Router) + TypeScript | SSR/ISR for SEO + fast reading pages; one codebase |
| Styling | Tailwind CSS | fast, consistent, typography-friendly |
| i18n | next-intl (or built-in dictionaries) | locale routing + message catalogs |
| ORM | Prisma | typed schema, migrations, relations |
| Database | PostgreSQL (Neon or Supabase) | FTS + pg_trgm built in; pgvector upgrade path |
| Search | Postgres FTS + pg_trgm + intent→topic mapping | keyword/tag-based, explainable, no runtime AI |
| Validation | Zod | shared schemas for API + content |
| Auth (Phase 3) | Auth.js (NextAuth) or Supabase Auth | see `PLAN.md` Section 21 |
| Testing | Vitest, Playwright | unit/integration + E2E |
| Hosting | Vercel + managed Postgres | low-ops, preview deployments |
| Observability | Vercel Analytics; Sentry optional | minimal, privacy-conscious |

## 5. Repository Layout

```
words-when/
├── app/                        # Next.js App Router
│   └── [locale]/
│       ├── page.tsx            # home
│       ├── search/page.tsx
│       ├── topics/page.tsx
│       ├── topics/[topic]/page.tsx
│       ├── readings/[slug]/page.tsx
│       ├── library/page.tsx    # Phase 3
│       ├── login/page.tsx      # Phase 3
│       ├── about/page.tsx
│       ├── privacy/page.tsx
│       └── disclaimer/page.tsx
├── app/api/                    # route handlers
│   ├── search/route.ts
│   ├── readings/route.ts
│   ├── readings/[slug]/route.ts
│   ├── topics/route.ts
│   └── ...                     # Phase 3: bookmarks, notes, auth
├── components/                 # SearchBar, ResultCard, ReadingBody, TopicChip, ...
├── lib/
│   ├── db/                     # Prisma client singleton
│   ├── search/                 # normalization, intent map, ranking, query builders
│   ├── i18n/                   # locale config, helpers
│   ├── validation/             # zod schemas (API + content)
│   └── config/                 # ranking weights, limits
├── messages/                   # next-intl catalogs (en.json, id.json)
├── mock/                       # Phase 1 mock data (topics, readings) served via lib/data
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── content/
│   ├── books/<slug>/book.yaml
│   ├── readings/<slug>/{meta.yaml,en.md,id.md}
│   ├── drafts/                 # pipeline output awaiting review
│   └── published/              # reviewed, seedable
├── scripts/
│   ├── generate-drafts.ts
│   ├── validate-content.ts
│   └── seed.ts
├── public/                     # static assets (covers, future audio)
├── tests/{unit,integration,e2e}/
├── proxy.ts                    # locale detection/redirect (Next 16 middleware)
└── ...
```

## 6. Data Layer

Schema entities and relationships are defined in `PLAN.md` Section 10. Architecture notes:

- **Canonical vs localized split**: `Reading`, `Book`, `Author`, `Topic` hold language-neutral data; `*Translation` tables hold localized text keyed by `locale`. Enables consistent discovery + locale switching.
- **Prisma access**: a single `PrismaClient` singleton (`lib/db`) to avoid connection exhaustion in serverless.
- **Connection pooling**: use the managed pooler (Neon pooled / Supabase pooler) with the DATABASE_URL for runtime and a direct URL for migrations.
- **Full-text columns**: `ReadingTranslation` search vectors are maintained by SQL migrations (Prisma does not model `tsvector` natively) and queried via raw SQL from the search service.
- **Indexes**: unique business keys (`Reading.slug`, `Topic.key`, `(readingId, locale)`), GIN on search vectors and pg_trgm columns, FK indexes on join tables.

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
  A[book.yaml + notes] --> B[generate-drafts.ts]
  B -->|prompt| C[LLM API]
  C -->|drafts| D[content/drafts/]
  D --> E[Human review/edit]
  E --> F[content/published/]
  F --> G[validate-content.ts]
  G -->|valid| H[seed.ts]
  H -->|idempotent upsert| I[(PostgreSQL)]
  G -->|invalid| E
```

Principles:
- **Build-time only**: no runtime dependency on LLM.
- **Schema-gated**: `validate-content.ts` enforces Zod schema, required locales, rights constraints, excerpt length caps.
- **Idempotent**: `seed.ts` upserts by `slug`; safe to re-run.
- **Provenance**: each seeded reading stores model, reviewer, timestamp.
- **Rights-enforced**: refuses content whose verbatim length conflicts with `rightsStatus`.

## 8. Search Architecture

Layered, explainable, tunable. Strategy in `PLAN.md` Section 13.

```mermaid
graph TB
  Q[query + locale + filters] --> N[Normalize: case/diacritics/stopwords/length cap]
  N --> FTS[Postgres FTS tsvector]
  N --> TRGM[pg_trgm similarity]
  N --> MAP[Intent -> canonical topic keys]
  FTS --> RANK[Ranking service]
  TRGM --> RANK
  MAP --> RANK
  RANK -->|score| OUT[Ranked results]
  OUT --> FB{any results?}
  FB -->|no| Fallback[topic overlap -> trgm -> curated set]
  FB -->|yes| RESP[Response]
  Fallback --> RESP
```

- **Module**: `lib/search/` exposes `search(query, opts): Result[]`.
- **Ranking config**: weights live in `lib/config` (not hardcoded): `w_fts`, `w_trgm`, `w_topic`, `w_editorial`.
- **Intent mapping**: per-locale synonym dictionary maps phrases to canonical topic keys (bridges free-text → tags without AI). Corpus is small, so in-app re-ranking is acceptable.
- **Interface stability**: the search service signature stays the same when pgvector semantic search is added in Phase 4.

## 9. Internationalization (i18n) Architecture

- **Locale routing**: `/[locale]/...` with `proxy.ts` handling detection and redirect. Supported: `en`, `id`.
- **UI strings**: message catalogs in `messages/en.json` and `messages/id.json` via next-intl.
- **Content**: localized rows in `*Translation` tables; both locales resolve the same underlying entity, so switching preserves context.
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
  - Home/topics/reading detail → static or ISR (revalidate on seed/deploy).
  - Search → dynamic, client fetch to `/api/search` with debounce.
  - Library/notes (Phase 3) → dynamic, session-aware.
- **Component boundaries** (see `PLAN.md` Section 15): `SearchBar`, `ResultCard`, `ReadingBody`, `TopicChip`, `TopicGrid`, `LocaleSwitcher`, `DisclaimerBanner`, `EmptyState`, `BookAttribution`, `BookmarkButton`, `NoteEditor`.
- **Accessibility first**: semantic landmarks, focus management, keyboard-navigable search, ARIA labels, contrast targets.
- **Reading layout**: single-column, typography-first, low-distraction; optional ambient audio lives here in the future (off by default).

## 12. Authentication & Authorization (Phase 3)

- **Provider**: per `PLAN.md` Section 21 (Auth.js magic link recommended; Supabase Auth if using Supabase).
- **Session**: server-side session; user identified for bookmarks/notes routes.
- **Authorization**: users may only read/write their own bookmarks and notes; notes are never public.
- **Data lifecycle**: account deletion cascades to bookmarks/notes; privacy policy documents this.

## 13. Deployment & Environments

```mermaid
graph LR
  Dev[Local dev] -->|push| GH[Git repo]
  GH -->|PR| Prev[Vercel Preview + DB branch]
  GH -->|merge main| Prod[Vercel Production + Prod DB]
```

- **Environments**: Local → Preview (per PR) → Production.
- **Database**: managed Postgres; preview uses a DB branch (Neon) or separate schema (Supabase). Migrations applied with `prisma migrate deploy` in CI/at deploy.
- **Config/secrets**: environment variables via Vercel project settings; never committed. `.env.example` documents required keys (`DATABASE_URL`, `DIRECT_URL`, LLM key for local pipeline only, auth secrets).
- **CI gates**: lint, typecheck, unit, integration, content validation. Deploy blocked on red.

## 14. Cross-Cutting Concerns

### Security
- Zod validation at every boundary (API, content, env).
- Rate limiting on `/api/search` and auth routes.
- Standard security headers; no secrets in client bundle.
- Parameterized queries only; FTS queries built safely.

### Performance
- SSR/ISR + CDN caching; image optimization for covers.
- p95 search < 500ms for MVP corpus.
- Reading pages LCP < 2.5s on 4G.

### Observability
- Vercel Analytics for traffic; Sentry (optional) for errors.
- Structured server logging on search and pipeline runs.

### Privacy
- Minimal PII; no third-party tracking beyond analytics.
- Private notes encrypted at rest by the DB provider; deletable with account.

### Maintainability
- Single repo, typed end-to-end, shared Zod schemas between API and content pipeline.
- Ranking weights and limits centralized in config.
- Content changes are data, not code — no redeploy needed for content-only updates (seed + revalidate).

## 15. Testing Architecture

- **Unit (Vitest)**: search normalization/ranking, intent mapping, locale fallback, Zod schemas.
- **Integration**: route handlers and Prisma against an ephemeral test Postgres; seed idempotency.
- **Content QA**: `validate-content.ts` in CI.
- **E2E (Playwright)**: home → search → detail; topic browse; locale switch; (Phase 3) auth → bookmark → note.
- **Relevance fixtures**: curated query → expected slugs, asserting top-N hits.
- **Accessibility**: axe in component tests + manual audit of key pages.

## 16. Architecture Decision Records (ADRs)

Short log of key decisions and rationale. Full records can be added under `docs/adr/` later.

| ADR | Decision | Rationale | Revisit when |
| --- | --- | --- | --- |
| ADR-1 | Next.js full-stack | SSR/ISR for SEO + fast reading, one codebase for solo dev | scaling needs a separate API |
| ADR-2 | Postgres + Prisma | relational integrity, built-in FTS/pg_trgm, pgvector path | — |
| ADR-3 | Canonical taxonomy + translation tables | consistent discovery across locales, clean fallback | adding more languages |
| ADR-4 | Build-time AI, runtime AI-free | cheap, auditable, deterministic | content volume makes manual review a bottleneck |
| ADR-5 | Keyword/tag search first | explainable, sufficient at ~50 readings | relevance proves insufficient (Phase 4) |
| ADR-6 | Auth deferred to Phase 3 | validate discovery before identity overhead | early demand for saving |

## 17. Open Technical Items

Mirrors `PLAN.md` Section 21 where technical: auth provider, DB host (Neon vs Supabase), Prisma FTS migration approach details, rate-limit strategy, analytics/privacy posture. None block Phase 1 scaffolding.
