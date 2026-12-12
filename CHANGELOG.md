# Changelog

## [Unreleased]

## [0.2.0] - 2026-12-13

### Added

- `CLAUDE.md` agent rules, this changelog, the bug register (`docs/BUGS.md`), a pull request template and `npm run clean:cache`.
- Security workflow (`.github/workflows/security.yml`): gitleaks secret scan and Semgrep (blocking), `npm audit` (warn-only), on PRs, pushes and weekly.
- Dependabot (`.github/dependabot.yml`): weekly npm (minor and patch grouped) and GitHub Actions updates, PRs against `staging`.
- `.nvmrc` as the single Node version for CI.
- Release versioning: CI's "Release version" check blocks a PR into `master` without a version bump, a matching lockfile and a dated `CHANGELOG.md` section (`scripts/release.ts`). `.github/workflows/release.yml` tags each merge into `master` as `vX.Y.Z` and publishes a GitHub Release with that changelog section.

### Changed

- CI runs lint, typecheck, tests and build as parallel jobs, on PRs into and pushes to both `staging` and `master` (before: `master` only).
- Release tags are created by `.github/workflows/release.yml`, no longer by hand (`CLAUDE.md` rule 8).

### Security

- Next.js upgraded from 16.4.2 to 16.5.0.
