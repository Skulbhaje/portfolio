---
description: "Task list for the intermediate Microfrontends article"
---

# Tasks: Intermediate Microfrontends Article

**Input**: Design documents from `specs/003-microfrontends-content/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/article-ui.md`, `quickstart.md`

**Tests**: The Constitution and implementation plan require focused static-export regression checks.

## Phase 1: Setup

**Purpose**: Use the existing portfolio project and article tooling; no project initialization or dependencies are needed.

No setup tasks.

---

## Phase 2: Foundational

**Purpose**: Add regression coverage before changing the article content or catalogue.

- [x] T001 Add export-verifier assertions for article content coverage and section anchors, Home order and featured-note retention, and existing Writing entries in `scripts/verify-export.mjs`

**Checkpoint**: The verifier detects missing article coverage or accidental removal/reordering before implementation.

---

## Phase 3: User Story 1 - Evaluate Microfrontend boundaries and bundles (Priority: P1)

**Goal**: Publish an original, technically substantive article for intermediate developers with prior Microfrontend experience.

**Independent Test**: The export verifier confirms the existing route contains the required section headings and topic coverage; review the prose against the sourced research in `specs/003-microfrontends-content/research.md`.

### Implementation

- [x] T002 Create the original 1,600–2,000-word article in `src/content/microfrontends-article.ts`, typed as `Article`; preserve `Article.slug`, `Article.title`, `Article.category`, `Article.minutes`, `Article.summary`, and `Article.sections`, plus `ArticleSection.title`, `ArticleSection.body`, and `ArticleSection.blocks`, as defined in `specs/003-microfrontends-content/data-model.md`; cover the outline in `specs/003-microfrontends-content/plan.md` and cite the public references in `specs/003-microfrontends-content/research.md`

**Checkpoint**: Article content is complete, original, source-attributed, and aimed at the specified intermediate audience.

---

## Phase 4: User Story 2 - Find the article from the home page (Priority: P2)

**Goal**: Keep the article discoverable second on Home without losing existing featured notes or Writing entries.

**Independent Test**: The export verifier confirms the SDD link is first, the Microfrontends link is second, current featured notes remain, and all existing notes remain listed on Writing.

### Implementation

- [x] T003 Replace the inline Microfrontends entry with `microfrontendsArticle` immediately after `sddArticle` in `src/content/articles.ts`, preserving all other catalogue entries and the current three-card Home selection

**Checkpoint**: Home ordering and all existing article links remain correct in the generated site.

---

## Phase 5: Polish & Cross-Cutting Validation

**Purpose**: Verify the full feature against the static export, responsive, accessibility, and compatibility requirements.

- [x] T004 Run the TypeScript check, `/portfolio` production build, and export verifier from `specs/003-microfrontends-content/quickstart.md` using `package.json` and `scripts/verify-export.mjs`; record the generated Microfrontends page size against the 54,818-byte local pre-change baseline
- [x] T005 Verify Home, Writing, and the Microfrontends article at desktop and narrow mobile widths, including contents-anchor keyboard use, dark theme, and RTL behavior, following `specs/003-microfrontends-content/contracts/article-ui.md` and `specs/003-microfrontends-content/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No setup is required.
- **Foundational (Phase 2)**: T001 must pass its expected pre-implementation check before article implementation.
- **User Story 1 (Phase 3)**: Depends on the foundational regression checks.
- **User Story 2 (Phase 4)**: Depends on User Story 1 because the catalogue registers the new article module.
- **Polish (Phase 5)**: Depends on both user stories.

### User Story Dependencies

- **US1 (P1)**: Starts after T001; independently delivers the expanded Microfrontends article at its existing route.
- **US2 (P2)**: Starts after US1; wires the article into the ordered catalogue and preserves the Home and Writing journeys.

### Parallel Opportunities

- No implementation tasks are parallel: T001 is deliberately written first, and catalogue registration depends on the new article module.
- After T003, final automated and browser verification may be performed by separate reviewers, but browser visual checks depend on a successfully generated export.

## Implementation Strategy

### MVP First

Complete T001 and T002, then verify the article directly at its existing route. This provides the substantive content while retaining the current catalogue entry until the module is ready to register.

### Incremental Delivery

1. Establish regression checks.
2. Write and review the standalone article module.
3. Register the module in the existing order and verify Home/Writing navigation.
4. Run all static checks and browser scenarios before review.

## Notes

- Content must be original synthesis, not copied passages from source articles.
- Keep all claims and Webpack-specific details attributed and accurately scoped.
- Do not add a renderer, dependency, runtime service, or new public route.

## Implementation Results

- `npm run check`: passed.
- `NEXT_PUBLIC_BASE_PATH=/portfolio npm run build` and `NEXT_PUBLIC_BASE_PATH=/portfolio node scripts/verify-export.mjs`: passed; 22 exported pages verified.
- `out/blog/microfrontends/index.html`: 85,976 bytes, compared with the 54,818-byte pre-change baseline (+31,158 bytes).
- Browser smoke checks passed on Home, Writing, and the article at 1440px and 390px with no horizontal overflow; keyboard contents navigation, dark theme, and RTL direction were also checked.
- This records local validation only; no Pages deployment is claimed.
