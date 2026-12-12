# Bug register

Next number: BUG-002

Levels: **Critical** (site down, data or rights breach), **High** (a main flow is broken), **Medium** (broken with a workaround), **Low** (cosmetic or minor).

Status: Open, Fixed, Won't fix. Newest first.

| ID | Level | Status | Date | Where | Title | Fix |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | Medium | Open | 2026-12-09 | `app/[locale]/search/page.tsx` | Duplicate `q` params crash search with a 500 | — |

## Details

### BUG-001 — Duplicate `q` params crash search with a 500

- **Where:** `app/[locale]/search/page.tsx:23-24`
- **Repro:** open `/id/search?q=a&q=b` (production server).
- **Expected:** treat the query as one string (first value or joined) or return an empty/error state.
- **Actual:** `q` is `string[]`; `(q ?? "").slice(...)` returns an array and `.trim()` throws, so the page returns 500.
- **Notes:** only one `q` value is normal; crafted URLs and duplicate form fields hit this. `topic` is compared with `===`, so an array there fails closed and does not crash.
