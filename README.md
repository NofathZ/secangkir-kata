# Secangkir Kata

> Working name until a final check of domain and trademark. The repository and package are called `secangkir-kata`.

A contextual reading library. Some words find us at the right time.

Help people discover meaningful passages, ideas, and reflections from books based on what they are going through — heartbreak, grief, career setbacks, difficult family relationships, loneliness, self-improvement, and more.

> Status: **Phase 1 (foundation) scaffolded.** Browsable UI running on JSON content in `content/` — no database. See [`docs/PROGRESS.md`](./docs/PROGRESS.md) for what's next, [`PLAN.md`](./PLAN.md) for scope, and [`TECHNICAL_DOCUMENTATION.md`](./TECHNICAL_DOCUMENTATION.md) for architecture.

## Documentation

- [`PLAN.md`](./PLAN.md) — vision, requirements, data model, content pipeline, search strategy, milestones.
- [`TECHNICAL_DOCUMENTATION.md`](./TECHNICAL_DOCUMENTATION.md) — architecture, modules, data flow, deployment.
- [`docs/CONTENT-GUIDELINES.md`](./docs/CONTENT-GUIDELINES.md) — how to write and review a reading.
- [`AGENTS.md`](./AGENTS.md) — conventions and commands for contributors (and AI agents).
- [`CLAUDE.md`](./CLAUDE.md) — architecture and workflow rules for AI agents.
- [`CHANGELOG.md`](./CHANGELOG.md) — changes per release.
- [`docs/BUGS.md`](./docs/BUGS.md) — bug register.

## Principles

- Relevance over quantity; context over isolated quotes.
- Warm and human, never preachy. The reader should leave steadier and more hopeful.
- Respect the original author's meaning and intellectual property.
- Not a substitute for professional mental health support.

## Planned stack

Next.js (App Router) + TypeScript · JSON content files (Zod-validated) · in-memory keyword search · Tailwind CSS · next-intl (Indonesian only for now) · Vercel.

## Getting started

Requires Node 20.9+ (CI uses Node 24).

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /id
```

Content lives in `content/` as JSON and is validated when loaded through `lib/data`; there is no database. Environment variable names are listed in [`.env.example`](./.env.example).

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| Typecheck | `npm run typecheck` |
| Tests | `npm run test` |
| Validate content | `npm run validate:content` |
| Clear caches | `npm run clean:cache` |

## Repository layout

See `TECHNICAL_DOCUMENTATION.md` Section 5 for the full planned layout.

## License

To be decided (code license and content rights are handled separately).
