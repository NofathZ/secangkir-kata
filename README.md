# words-when

A contextual reading library. Some words find us at the right time.

Help people discover meaningful passages, ideas, and reflections from books based on what they are going through — heartbreak, grief, career setbacks, difficult family relationships, loneliness, self-improvement, and more.

> Status: **planning / pre-scaffold.** The application is not built yet. See the docs below for the plan and architecture.

## Documentation

- [`PLAN.md`](./PLAN.md) — vision, requirements, data model, content pipeline, search strategy, milestones.
- [`TECHNICAL_DOCUMENTATION.md`](./TECHNICAL_DOCUMENTATION.md) — architecture, modules, data flow, deployment.
- [`docs/CONTENT-GUIDELINES.md`](./docs/CONTENT-GUIDELINES.md) — how to write and review a reading.
- [`AGENTS.md`](./AGENTS.md) — conventions and commands for contributors (and AI agents).

## Principles

- Relevance over quantity; context over isolated quotes.
- Warm and human, never preachy. The reader should leave steadier and more hopeful.
- Respect the original author's meaning and intellectual property.
- Not a substitute for professional mental health support.

## Planned stack

Next.js (App Router) + TypeScript · PostgreSQL + Prisma · Postgres FTS + pg_trgm search · Tailwind CSS · next-intl (EN + ID) · Vercel.

## Getting started

> Not available yet — the project will be scaffolded in Phase 1. Setup, scripts, and environment variables will be documented here once the app exists.

Planned environment variables are listed in [`.env.example`](./.env.example).

## Repository layout

See `TECHNICAL_DOCUMENTATION.md` Section 5 for the full planned layout.

## License

To be decided (code license and content rights are handled separately).
