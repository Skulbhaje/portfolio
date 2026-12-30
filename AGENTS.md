<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio engineering harness

Read [the constitution](.specify/memory/constitution.md) before any change.
Follow [architecture](docs/architecture.md), [coding standards](docs/coding-standards.md),
[security guidelines](docs/security-guidelines.md), [harness workflow](docs/harness.md)
and the existing [skills.md](skills.md). These complement, not override, the constitution.

- Work from the owner-approved specification and plan in `specs/<feature>/`.
  Clarify material scope, security, privacy, architecture and UX decisions first.
  Reuse existing patterns; keep UI/content changes focused. Never invent professional
  claims, remove approved content, or redesign unrelated sections.
- Keep the Next.js static export, TypeScript strict checks, shared tokens, current
  themes, accessibility, languages, and /portfolio base path intact. Do not add
  a server, API, secret, tracking, unapproved external integration or runtime
  package without an approved need.
- Add or update meaningful regression checks before fixing behavior when feasible.
  Install with `npm ci`, install Chromium with `npm run browser:install`, then
  run `npm run validate`. Use `npm run lint`, `npm run typecheck`,
  `npm run test:unit`, `npm run test:integration` and `npm run test:e2e` to isolate
  failures. The last two require the production export.
- On failure, inspect the actual diagnostic, make a scoped correction, rerun the
  failed gate, then rerun the full suite. Limit autonomous correction to two
  attempts per same failure; stop and report persistent/ambiguous failures.
  Never bypass a gate, suppress errors, weaken assertions, fabricate test results,
  or silently change the approved spec. Escalate changes to scope and dependencies.
- Review the diff for unrelated files, secrets, generated assets and accidental
  regressions. Record what was tested, what failed or was not tested, and link
  the relevant spec and evidence in the PR. Do not mark an unverified task done.
- Use a feature branch and reviewed PR. Do not merge, change branch protection,
  publish, or grant production permissions without owner authorization. PR CI
  is read-only and must not deploy. A local build is not a successful live release.
