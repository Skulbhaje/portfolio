# Research: Portfolio Engineering Guide

## Technology and route

**Decision**: Add a normal App Router page at `/engineering/`, with static
content and metadata.

**Rationale**: The repository already uses App Router page files and exports
static HTML with `output: 'export'`. The installed Next.js 16 documentation
confirms App Router pages render at build time for static export. A normal
static route needs no dynamic params or server feature.

**Alternatives considered**: A dynamic content route was rejected because this
is one stable explanatory page and dynamic route generation adds no value. A
client-rendered page was rejected because the page has no interactive state.

## Content organization

**Decision**: Keep page copy and structured topics in a typed content module,
rendered by a focused component from a thin route.

**Rationale**: This follows the repository's separation of `src/app/`,
`src/components/`, and `src/content/` and keeps the route easy to review.

**Alternatives considered**: Embedding all copy in a route was rejected because
the guide spans multiple sections and directory mapping; adding a CMS or
external data source was rejected because the project is static-first.

## Source of truth and links

**Decision**: Ground stack/structure in `README.md` and `docs/architecture.md`,
SDD in `.specify/memory/constitution.md` and `specs/`, Harness Engineering in
`docs/harness.md`, validation in `package.json` and `scripts/validate.sh`, and
deployment in `.github/workflows/pages.yml`.

**Rationale**: These are already tracked, owner-maintained sources describing
the current project. Public source links make detailed documentation available
without copying whole contributor guides into the visitor page.

**Alternatives considered**: Describing generic AI practices without citing
repository artifacts was rejected because the user asked how these practices
are used here. Describing remote deployment as completed was rejected; only
the workflow and local validation are verifiable in this change.

## Validation and accessibility

**Decision**: Extend existing export verification for route presence and
required guide topics, include the route in the HTTP integration test, and add
a browser check for discovery, keyboard link access, and mobile overflow.

**Rationale**: These are the established test layers for static route
correctness and visitor journeys. The page uses existing responsive tokens and
semantic links without introducing a new runtime dependency.

**Alternatives considered**: A standalone test framework or only checking that
the page file compiles was rejected as unnecessary or insufficient.
