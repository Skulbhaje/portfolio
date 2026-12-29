# Tasks: SDD Engineering Note

**Input**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/article-ui.md](./contracts/article-ui.md), [quickstart.md](./quickstart.md)

## Phase 1: Preparation and acceptance checks

- [x] T001 Review repository constitution, current content and installed Spec Kit guidance; record research and clarified scope in `research.md` and `spec.md`.
- [x] T002 Write technical plan, typed content model, interface contract, validation guide, requirements checklist and tasks under `specs/002-sdd-engineering-note/`.
- [ ] T003 Add pre-implementation static regression checks in `scripts/verify-export.mjs` for new required route, first listing links and tutorial contract; prove the baseline fails new checks.

## Phase 2: User Story 1 — First placement

- [ ] T004 [US1] Define Article and optional ArticleSection/ArticleBlock types in `src/content/articles.ts` (Article.slug, title, category, summary, minutes, sections; ArticleSection.title, body, blocks; ArticleBlock discriminated union per `data-model.md`); preserve all existing entries.
- [ ] T005 [US1] Add `src/content/sdd-article.ts` and place its article first in `src/content/articles.ts`; use existing Home and Writing lists and generated route without duplicating their data.

## Phase 3: User Story 2 — In-depth learning guide

- [ ] T006 [US2] Author all eleven stages in `src/content/sdd-article.ts` with the same feature example, verified release commands, artifacts, code, semantic lists, flow and references (FR-003–FR-005, FR-009).
- [ ] T007 [US2] Implement typed block renderer at `src/components/article-content.tsx` and integrate it in `src/app/blog/[slug]/page.tsx` preserving section anchors, back navigation and legacy prose (FR-006–FR-007).

## Phase 4: User Story 3 — Accessible, responsive display

- [ ] T008 [US3] Add scoped token-based article block styles to `src/styles/globals.css`; verify wrapping, LTR code, semantic flow, visible keyboard focus and theme/RTL compatibility (FR-008).

## Phase 5: Verification and release preparation

- [ ] T009 Run TypeScript check, production build and export verifier for `/portfolio`; check listing order, required article route, anchor resolution and all legacy routes.
- [ ] T010 Run browser acceptance checks from `quickstart.md` at 320, 390, 768, 1440 px, keyboard, dark and RTL, and legacy article; record actual results.
- [ ] T011 Update content guidance in `README.md`, inspect diff and rerun applicable gates; review requirement-to-task consistency and convergence.
- [ ] T012 Open owner-reviewed PR with spec and evidence; publishing remains pending until authorized merge and Pages success. Do not mark deployment complete.

## Dependencies and execution

T001–T003 precede application code; T004 precedes T005–T007; T005–T007 precede UI verification T008–T010. T009 and T010 gate T011/T012. No additional dependencies or service changes.

## Independent testing

- US1: verify first link on both listings, existing notes and generated route.
- US2: verify eleven stages, example content, contents links, commands and flow.
- US3: verify narrow screen, dark theme, RTL, keyboard and prior note.
