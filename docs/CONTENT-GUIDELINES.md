# CONTENT-GUIDELINES.md

How to write, review, and publish a reading. Content is the product — these rules protect quality, tone, and legal safety.

## 1. What a reading is

A reading is one meaning-bearing unit a user can find, read, and (later) bookmark. For now each reading is Indonesian only (`translations.id`). Other languages are deferred.

Fields per reading (see `PLAN.md` Section 10):

- `title` — short, human, not clickbait.
- `summary` — what the idea is, in plain language.
- `reflection` — the original interpretation/reflection that gives it relevance.
- `whyRelevant` — one or two sentences tying it to a life situation.
- `topics` — canonical topic keys, with weights.
- `rightsStatus`, `type`, provenance.

## 2. Tone

- Warm and human. Write like a friend who has been there, not an expert lecturing.
- The reader should leave feeling **steadier and a little more hopeful**.
- No preachiness, no judgment, no toxic positivity. Acknowledge the difficulty first.
- Plain language. Avoid therapy-speak and clichés.
- Never claim to replace professional mental health support.

## 3. Rights tiers (in order of preference)

| Tier | `rightsStatus` | Meaning | Rules |
| --- | --- | --- | --- |
| A | `public_domain` | Work is out of copyright | May quote more freely; still attribute |
| B | `original_interpretation` | Your own summary/reflection | Preferred default; no verbatim limit needed |
| C | `fair_use_excerpt` | Short quote from an in-copyright work + commentary | Small excerpt only, attributed, with original commentary |
| D | `licensed` | Permission obtained from rights holder | Follow the license terms exactly |

Rules:
- **Paraphrase by default.** Original interpretation (Tier B) must be the majority of a reading.
- **Quotes are triggers, not the content.** A short excerpt may open or anchor a reading; the reflection carries it.
- **Always attribute** author + book title (+ page/chapter when available).
- **"It promotes the book" is not a legal defense.** Keep excerpts within the cap and transformative.
- Never fabricate a quote or a source.

## 4. Excerpt limits

- `fair_use_excerpt` (Tier C): maximum **~60 words / 400 characters** of verbatim text per reading, and never more than one continuous passage.
- `public_domain` (Tier A): longer quotes allowed; still keep it purposeful.
- The pipeline refuses to publish content whose verbatim length exceeds the cap for its `rightsStatus`. The exact cap lives in `lib/config`.

## 5. Taxonomy & coverage

- Use **canonical topic keys** (language-neutral), never locale-specific keys.
- Tag broadly enough that every theme has enough readings. **Coverage rule:** aim for ≥2 readings per topic; mark thin topics as "still growing" rather than hiding them.
- Starter theme clusters: heartbreak/rejection, grief/loss, letting go, guilt/regret, self-acceptance, self-worth, anxiety, loneliness, career-setback, growth/motivation, family-conflict, relationships, transitions, purpose/meaning.

## 6. Language

- The site is Indonesian-only for now. Every reading has `translations.id` only.
- Use natural, warm Indonesian ("kamu"), not literal or stiff phrasing.
- English is deferred. Adding a locale later means adding it to `lib/domain/locale.ts`, `messages/`, and the content translations.
- Readings from sources that deal with suicide, self-harm, or depression must follow `docs/SAFEGUARDING.md`.

## 7. Authoring workflow

1. Add the book to `content/books.json`.
2. Draft readings via `npm run drafts:generate` (LLM output → `content/drafts/`).
3. **Human review is mandatory.** Edit for tone, accuracy, topics, rights tier, and excerpt length. Never publish an unreviewed draft.
4. Move approved files to `content/readings/<slug>.json` (one file per reading, both locales).
5. Run `npm run validate:content`; fix any errors.
6. Commit; the build re-validates and publishes.

## 8. Provenance & review

- Every reading records the generating model and the reviewer + timestamp.
- Reviewed content is the source of truth; drafts are disposable.
- Do not publish anything that conflicts with its `rightsStatus`.
