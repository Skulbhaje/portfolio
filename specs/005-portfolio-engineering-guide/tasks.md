---
description: "Task list for the Portfolio Engineering Guide"
---

# Tasks: Portfolio Engineering Guide

**Input**: Design documents from `specs/005-portfolio-engineering-guide/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/engineering-guide-ui.md`, `quickstart.md`

**Tests**: The specification and project constitution require regression coverage for the exported route and visitor journey.

## Phase 1: Setup

**Purpose**: Reuse the existing portfolio application and validation harness.

No setup tasks or dependencies are required.

---

## Phase 2: Foundational

**Purpose**: Establish failing regression checks before page implementation.

- [x] T001 [P] Add export assertions for the Engineering route and required guide topics in `scripts/verify-export.mjs`
- [x] T002 [P] Add an HTTP integration assertion for the exported Engineering route and its required topics in `tests/integration/export.test.mjs`
- [x] T003 [P] Add a browser journey proving Lab-only discovery, keyboard access, mobile overflow, theme, and RTL behavior in `tests/e2e/portfolio.test.mjs`

**Checkpoint**: The new checks detect the missing route or visitor experience before implementation.

---

## Phase 3: User Story 1 - Understand how the portfolio is engineered (Priority: P1)

**Goal**: Give visitors one discoverable, accurate static guide to the project's stack, structure, AI practices, development workflow, and deployment.

**Independent Test**: Run the export verifier and integration/E2E checks; confirm the new route builds and exposes each required topic, its Lab-page link, keyboard access, and readable mobile/RTL layouts.

### Implementation

- [x] T004 [US1] Add typed Engineering guide copy for the stack, repository map, SDD, Harness Engineering, lifecycle, and source references in `src/content/engineering-guide.ts`
- [x] T005 [US1] Render the guide content with semantic sections and metadata from `src/app/engineering/page.tsx` using `src/components/engineering-guide.tsx`
- [x] T006 [US1] Add a Lab-only guide link in `src/app/lab/page.tsx` and token-based responsive styling to `src/styles/globals.css`

**Checkpoint**: The Engineering page is complete and discoverable, with all acceptance topics present and no client-only requirement.

---

## Phase 4: Polish & Cross-Cutting Validation

**Purpose**: Verify the full page against the project release gate.

- [x] T007 Run `NEXT_PUBLIC_BASE_PATH=/portfolio npm run validate` and record results against `specs/005-portfolio-engineering-guide/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No setup is required.
- **Foundational (Phase 2)**: T001-T003 are regression tests and must be added before implementation; they can be authored in parallel because they touch different files.
- **User Story 1 (Phase 3)**: Depends on the three foundational checks.
- **Polish (Phase 4)**: Depends on implementation and runs the full validation gate.

### User Story Dependencies

- **US1 (P1)**: The only story; independently delivers and verifies the entire requested page.

### Parallel Opportunities

- T001, T002, and T003 can run in parallel.
- Implementation is sequential after tests: content precedes route composition; route/component structure precedes final navigation and styling integration.

## Implementation Strategy

1. Add focused failing export, integration, and browser regression coverage.
2. Implement the content, page composition, Lab-only discovery link, and responsive styles.
3. Run the full static-export validation gate and resolve any failures within scope.

## Notes

- `[P]` tasks modify different files and have no dependency on another incomplete task.
- Keep repository statements grounded in the existing project documents and workflow.
- Do not deploy or commit as part of this feature.
