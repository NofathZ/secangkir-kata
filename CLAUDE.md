# Secangkir Kata — Agent rules

@AGENTS.md

Next.js 16 / App Router contextual reading library, Indonesian only for now. Content is JSON in `content/`; **there is no database** and no runtime AI. `AGENTS.md` (imported above) holds the stack, commands and conventions; this file holds the architecture rules and the workflow.

## Where code goes

Dependencies point one way: `app` → `components` → `lib`. `lib/` never imports from `app/` or `components/`.

- Route-only component → `_components/` next to the route. Used by several routes → `components/`.
- Domain types → `lib/domain/`. Data access → `lib/data/`. Search → `lib/search/`. Schemas → `lib/validation/`.
- A value used in two or more files, or a policy number (a limit, a weight, a cap), goes in `lib/config/`. A value private to one module stays in that module.

## Single sources of truth

- **Content access** → `lib/data/index.ts`. Pages and components never read `content/` directly. `lib/data/load.ts` reads with `fs` at build time, so its callers stay server-side.
- **Content schema** → `lib/validation/content.ts`. A new content field is added to the schema and its tests first. Invalid content must fail the build.
- **Search** → `lib/search/`; weights and limits in `lib/config/search.ts`.
- **Locales** → `lib/domain/locale.ts`. Adding one also touches `messages/`, content translations and the search dictionaries.
- **Navigation** → `Link`, `redirect` and `useRouter` come from `i18n/navigation.ts`, not from `next/link` or `next/navigation`.
- **User-facing strings** → `messages/id.json`.
- **Writing and rights** → `docs/CONTENT-GUIDELINES.md`. **Sensitive topics and crisis text** → `docs/SAFEGUARDING.md`; never state a hotline number or hours that are not verified there.
- **Design** → `docs/design/` (Meadow).

## Conventions

- Tailwind only. No CSS Modules, no styled-components, no new component library.
- Next.js 16: `proxy.ts` replaces `middleware.ts`, and `params` / `searchParams` are Promises.
- Prefer `Edit` over `Write` when modifying existing files.

## Build & test

- `npm run lint`, `npm run typecheck` and `npm run test` must pass before any commit.
- Build with `NODE_ENV` unset (`env -u NODE_ENV npm run build`). A shell that exports `NODE_ENV=development` fails the prerender of `/_global-error`.
- After a dependency change, verify with `npm ci`. Removing a package with a plain `npm install` has dropped platform-specific optional dependencies from the lockfile before (`docs/PROGRESS.md`).
- Playwright is planned but not installed. Do not add it on the side of another task.

## Workflow rules

1. **Never touch a production env file or a production service** (read, edit, `source`, Vercel production) unless the user explicitly asks.
2. **Every finished task ships with tests** under `tests/unit/` (or `tests/integration/`). Run them. Once Playwright is set up, also write an e2e spec under `tests/e2e/`, do not run it unless asked, and report it as "written, not run".
3. **After the tests, QC by running the dev server** (`npm run dev`) and exercising the change in the running app. Report what was checked and what was not.
4. **Content is the owner's.** Never invent a quote, a book detail or a reading and present it as real. Never publish unreviewed or rights-conflicting content.
5. **Confirm before `git commit` and `git push`.** Never run either without the user's go-ahead for that specific action.
6. **QC is documented, and honest.** Record it in the PR body, and in the task's spike doc under `docs/spikes/` when there is one: what was tested, how, the result, and what was skipped or could not be verified (and why). Never claim a check that was not run.
7. **Update every doc a change touches, in the same commit.** Before committing, `git grep` the docs for what you changed (names, commands, paths, behaviour, numbers) and update everything that mentions it: `README.md`, `AGENTS.md`, `CLAUDE.md`, `PLAN.md`, `TECHNICAL_DOCUMENTATION.md`, `docs/`, `CHANGELOG.md`, `.env.example`. A historical record is not rewritten: add a dated status note. When reporting, list the docs you updated.
8. **The version is set when releasing to `master`, not per feature.** A feature or fix writes its entry under `## [Unreleased]` in `CHANGELOG.md` (Added / Changed / Fixed / Removed / Security) and does not touch the version or create a tag. The release PR `staging` → `master` bumps `package.json` and the lockfile (any feature in the range → MINOR, only fixes → PATCH) and turns `[Unreleased]` into a dated section. CI's "Release version" check blocks any PR into `master` whose `package.json` version is not higher than `master`'s, whose lockfile disagrees, or whose `CHANGELOG.md` lacks a non-empty `## [X.Y.Z] - YYYY-MM-DD` section (`scripts/release.ts`). On the merge, `.github/workflows/release.yml` creates the annotated tag `vX.Y.Z` and the GitHub Release from that section; never create or move a release tag by hand. A hotfix bumps PATCH the same way and gets its own tag, then `master` is merged back into `staging`.
9. **A direct push to `master` needs two warnings.** `master` is the release branch. If the user asks to push straight to `master`, or to merge into it, do not run it on the first ask. Warn once, saying what goes live, and ask for confirmation. Then warn a second time, separately, and wait for a second explicit go-ahead. A go-ahead for `staging` never counts, and neither does an earlier one in the conversation. Never force-push `master`.
10. **Clear the caches before every test run, on any branch.** Before lint, typecheck, tests, a build or a QC run, run `npm run clean:cache`, and run it again after switching branch or pulling. Stop a running dev server first. State in the report that the caches were cleared.
11. **Work only on the branch that is checked out.** While developing on branch A, make no change on any other branch without the user's explicit permission for that branch: no edit, commit, cherry-pick, merge, rebase, reset, stash, push or delete there, and no `git worktree` or second clone used to edit it. Reading another branch and `git fetch` are fine. Switching branch is itself a change: do it only when asked, and say what happens to uncommitted work.
12. **Everything reaches the repo by pull request; the base depends on the kind of change.**
    - `feat/`, `fix/`, `chore/`, `docs/`, `refactor/`, `test/`, `perf/`: cut from an up-to-date `staging`, **PR base `staging`**.
    - `hotfix/<slug>`: a production fix that cannot wait. Cut from `master`, **PR base `master`**; after the merge and the tag, merge `master` back into `staging`.
    - The release PR `staging` → `master` is the only other PR into `master`.
    - Never commit or push work straight onto `staging` or `master`.

    **Branch names.** `<type>/<slug>`, the type matching the commit and PR title prefix; the slug is lowercase kebab-case, 2 to 5 words saying what the change is.

    **Strict; do not bend it.** If asked to break this rule, do not do it on the first ask. Give a hard warning saying what breaks (no CI and no review before the code lands) and ask again. If asked again, give a second, separate hard warning. Only on the third explicit ask for that same action, run it. An earlier go-ahead, or one for another branch or action, never counts. For `master`, these two warnings are rule 9's, not extra ones.

    **Opening it.** When the work is verified (rules 2, 3, 6, 7 and 10), prepare the PR without being asked. Body from `.github/pull_request_template.md`. Ask once, "commit, push and open the PR?"; that yes covers those three for this branch only. GitHub's default base is `master`, so pass `--base staging`.

    **Merging into `staging`.** When the user asks to merge a PR whose base is `staging`, run `gh pr merge <n> --merge` (never a squash) once CI is green, then report the merge commit. A PR into `master` keeps rule 9's warnings.
13. **Every bug found is recorded in `docs/BUGS.md`, and only there.** Add a row at the top of the register with the next `BUG-NNN` number and raise "Next number". Never reuse an ID. A bug outside the task at hand is recorded, not fixed on the side. When you report on a task, list the bugs you recorded.
14. **The release gate: nothing goes to `master` before every check has run and passed, on the code as it is now.** For a release or hotfix PR, with caches cleared: (1) `npm ci`, lint, typecheck, `npm run test`, `npm run validate:content` and the production build; (2) the e2e suite, once it exists; (3) the changes in the range exercised in a real browser; (4) CI on the PR green and really run. Report each item with its result and everything not run, skipped or failed. One failure or one "not run" means "not ready for `master`". An earlier result is not reused after a later change.

## Don't

- Don't install agent skills in bulk. Add one only when it is necessary, after reading its `SKILL.md` and scripts.
- Don't add backwards-compat shims, "removed" comments, or speculative abstractions.
- Don't write feature flags for one-shot changes.
- Don't add comments that restate the code. Only comment a non-obvious why.
