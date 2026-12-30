# Implementation Plan: Portfolio Engineering Guide

**Branch**: `005-portfolio-engineering-guide` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Add a visitor-facing `/engineering/` page, linked only from the Lab page, that
explains the portfolio's real stack, repository structure, SDD and Harness
Engineering practices, validation flow, and GitHub Pages delivery. Keep it a
server-rendered static route, use existing design tokens, and cite the public
source documents behind repository-specific statements.

## Technical Context

- **Language/Version**: TypeScript 5.9.3, Node.js 22+ for build and validation.
- **Primary Dependencies**: Existing Next.js App Router 16.5.3, React 19.2.7,
  Lucide icons, custom CSS and existing local fonts; no new dependencies.
- **Storage**: Static, typed source content; no runtime storage or service.
- **Testing**: Existing policy lint, strict typecheck, Node unit/integration
  suites, static export verifier, and Playwright Core browser suite.
- **Target Platform**: Static HTML/CSS/JS export served at root locally and
  `/portfolio/` on GitHub Pages.
- **Project Type**: Existing static-first portfolio web application.
- **Performance Goals**: No new client-side state or hydration; no material
  increase in client JavaScript beyond the shared site shell.
- **Constraints**: Preserve static export, current routes, global themes,
  keyboard access, RTL behavior, configured base path, no new services.
- **Scale/Scope**: One new route and one discoverability link; describe
  existing project practices without changing their implementation.

## Constitution Check

- **I — SDD**: Spec, plan, testable page contract, and tasks are traceable.
- **II — Static-first**: The route is a build-time static page with no server
  behavior or dynamic data.
- **III — Modular/typed**: Route stays thin; static guide content and reusable
  presentation are separated; the existing global navigation is unchanged.
- **IV — UX**: Existing design language and responsive patterns are reused.
- **V — Accessibility**: Semantic headings/landmarks, visible link focus,
  keyboard checks, and mobile/RTL checks are planned.
- **VI — Verified content/privacy**: Claims are derived from tracked repo
  sources; links are deliberate HTTPS GitHub URLs; no private data is added.
- **VII — Performance**: No dependencies, third-party runtime calls, or
  unnecessary client component are added.
- **VIII — Verification/releases**: Regression checks and the full local
  validation gate are required; no deployment or merge is part of this task.

**Gate result**: Pass before and after design.

## Research Decisions

See [research.md](./research.md). Use a static content module and a thin route
with a reusable guide renderer. Link to the public repository's source docs
instead of duplicating contributor instructions. Validate the generated route
and primary visitor journey with existing export, integration, and browser
checks.

## Data Model and UI Contract

See [data-model.md](./data-model.md) and
[contracts/engineering-guide-ui.md](./contracts/engineering-guide-ui.md).
The content is a fixed, typed set of topics, repository areas, workflow stages,
and source references; there is no persisted entity or external API.

## Project Structure

```text
src/
├── app/engineering/page.tsx            # Static route and page metadata
├── components/engineering-guide.tsx    # Semantic page presentation
├── content/engineering-guide.ts        # Typed, repo-grounded page content
└── app/lab/page.tsx                    # Lab-only link to the guide
src/styles/globals.css                  # Guide-specific responsive styling
scripts/verify-export.mjs               # Exported route/content/link checks
tests/integration/export.test.mjs       # HTTP route smoke coverage
tests/e2e/portfolio.test.mjs            # Discoverability, responsive, keyboard
```

## Validation

Follow [quickstart.md](./quickstart.md). Run the repository's full
`npm run validate` gate with `NEXT_PUBLIC_BASE_PATH=/portfolio`. The browser
scenario checks Lab-only discovery, expected content, narrow viewport overflow, and
keyboard reachability. Export and integration checks verify the static file and
internal route under the deployed base path.

## Complexity Tracking

No constitutional exceptions or new dependencies.
