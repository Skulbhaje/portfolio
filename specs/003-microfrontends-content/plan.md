# Implementation Plan: Intermediate Microfrontends Article

**Branch**: `003-microfrontends-content` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Expand the existing Microfrontends note into an original, technically substantive guide for intermediate frontend developers who have already worked with Microfrontend architecture. Focus on the headline's central decision—boundaries before bundles—and make tradeoffs concrete across domain ownership, composition, dependency sharing, contracts, independent releases, and operational failure. Store the article as typed static content using the existing Article model and renderer; preserve the current article route, SDD-first/Home ordering, all current Home featured notes, and the complete Writing list.

## Technical Context

**Language/Version**: TypeScript 5.9, React 19, Next.js 16.5.3, Node.js 22+

**Primary Dependencies**: Existing `Article` content type and static article renderer; no new dependencies

**Storage**: Static TypeScript content; no runtime persistence

**Testing**: `npm run check`, production static export, `scripts/verify-export.mjs`, and targeted browser checks

**Target Platform**: GitHub Pages at `/portfolio/` and local development/preview at the root

**Project Type**: Single statically exported web application

**Performance Goals**: No new client-side JavaScript, runtime services, or external assets; keep the article output to roughly 1,600–2,000 words and compare the generated page size with the current article page

**Constraints**: Preserve the `/blog/microfrontends/` route and current article UI; satisfy intermediate technical depth without a bundler-specific setup tutorial; maintain mobile, theme, keyboard, and RTL usability

**Scale/Scope**: One original engineering article, a small catalog registration, and focused static-export regression checks

## Constitution Check

| Principle | Evidence and planned verification |
|---|---|
| I. Specification-Driven Development | Scope and audience are in `spec.md`; content topics and acceptance checks map to FR-001–FR-010. Tasks must trace to those requirements. |
| II. Static-First Architecture & Deployment Compatibility | Reuse the existing statically generated article route and `NEXT_PUBLIC_BASE_PATH`; no server behavior, runtime APIs, or new routes are required. Verify at `/portfolio/blog/microfrontends/`. |
| III. Modular, Typed & Maintainable Engineering | Define the article once in `src/content/microfrontends-article.ts`, typed as `Article`; register it in `src/content/articles.ts`, following the existing `sdd-article.ts` pattern. Reuse the current block renderer. |
| IV. Purposeful, Original & Responsive User Experience | No page redesign; retain current Home card order and Writing list. Use existing article sections, contents links, and responsive styles. Check desktop and narrow mobile. |
| V. Accessibility & Inclusive Language Support | Reuse semantic article sections, headings, lists, and labelled existing content blocks. Test contents anchors with keyboard; inspect long text, code/flow blocks, and RTL rendering. |
| VI. Verified Content, Privacy, Security & Responsible Integrations | Write original, attributed technical synthesis; mark examples illustrative; do not make owner-specific claims. Link only to relevant public technical references. |
| VII. Performance & Reliability by Design | Keep the article static and text-led; introduce no dependency, client interaction, or external asset. Compare generated route bytes and confirm the page remains usable without external services. |
| VIII. Verification, Regression Prevention & Safe Releases | Extend the existing export verifier with focused assertions for the current Home order, preserved featured entries, Writing catalog links, and article route/content. Run type check, Pages build, export verification, and browser checks. |

**Pre-research gate**: PASS. The feature is content-only and fits the static site architecture.

**Post-design gate**: PASS. No principle exception, new service, dependency, or design system is needed.

## Research Decisions

- **Audience and editorial depth**: Assume readers know what a Microfrontend is and have worked with one. Skip introductory definitions; explain the decisions, coupling, failure modes, and consequences that experienced developers must evaluate.
- **Boundaries before bundling**: Explain decomposition in terms of cohesive business capability, ownership, change coupling, and team autonomy first. Treat routes, packages, and bundles as possible delivery/composition mechanisms rather than proof of a sound boundary.
- **Composition tradeoffs**: Contrast build-time integration (simple delivery and dependency deduplication but coordinated rebuild/release) with runtime composition (more release independence but more runtime compatibility, availability, and operational responsibility). Keep the discussion conceptual and framework-agnostic.
- **Dependency sharing**: Present shared libraries as an explicit runtime compatibility policy, not an automatic bundle-size optimization. Discuss duplicated payload versus version constraints and shared-runtime coupling. Any Module Federation detail must be labelled as Webpack-specific and match its current documentation.
- **Content implementation**: Keep the long article in its own typed content module, following the established SDD article module. Reuse existing block types and rendering; do not add Markdown processing, raw HTML, diagrams as image assets, or a new content framework.
- **Sources**: Use Martin Fowler's [Micro Frontends](https://martinfowler.com/articles/micro-frontends.html) for architectural benefits, composition alternatives, team boundaries, and costs. Use the [Webpack Module Federation documentation](https://webpack.js.org/concepts/module-federation/) only to illustrate its container and shared-scope/version behavior. Paraphrase in original language and distinguish general guidance from tool-specific behavior.
- **Alternatives rejected**: A beginner-oriented glossary would not meet the stated audience; a Webpack configuration walkthrough would overfit one implementation; retaining all expanded copy inline in `articles.ts` would diverge from the existing separate long-form SDD content module; adding a new renderer or dependency is unnecessary.

## Content Outline

Target approximately 1,600–2,000 words in 7–9 meaningful sections, with an estimated reading time consistent with the final copy. Organize around the title rather than a beginner course:

1. **Start with the boundary, not the bundle** — quality tests for a candidate domain boundary; signs of shared change and hidden coordination.
2. **Prove team and release autonomy** — distinguish deployability from merely separate repositories/builds; identify organizational prerequisites.
3. **Choose a composition point deliberately** — compare build-time and runtime composition, including the coupling each moves into the build or production runtime.
4. **Treat shared dependencies as policy** — balance duplicated bytes against runtime/version coupling; identify what is safe to share and what should remain owned.
5. **Make contracts survive independent change** — stable capability-level interfaces, compatibility windows, ownership, and limited cross-application communication.
6. **Design for partial failure and diagnosis** — remote/load failure behavior, observability, rollback, and integration testing across independently released parts.
7. **Do / don't decision checklist** — actionable recommendations and anti-patterns, including horizontal/team-layer splits and unnecessary singleton/global-state coupling.
8. **Illustrative worked boundary** — a hypothetical learning product with course discovery, enrollment, and learner progress, showing a defensible capability seam and a tempting but poor split.
9. **When a modular frontend is better** — explicit conditions where one deployable application with internal module boundaries is the lower-cost choice.

Use the existing typed `flow`, `list`, and `links` blocks only where they improve comparison or scanning. Each section must still make sense as plain text. Link the original references at the end; do not present dated or tool-specific recommendations as universal rules.

## Project Structure

### Documentation (this feature)

```text
specs/003-microfrontends-content/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   └── article-ui.md
├── quickstart.md
└── checklists/
    └── requirements.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── page.tsx                    # Existing featured notes, no layout redesign
│   └── blog/[slug]/page.tsx        # Existing statically generated article route
├── components/
│   └── article-content.tsx         # Existing semantic rich-block renderer
└── content/
    ├── articles.ts                 # Register article in current order
    ├── microfrontends-article.ts   # New long-form typed article
    └── sdd-article.ts              # Existing first note and prior art
scripts/
└── verify-export.mjs               # Focused order, route, preservation assertions
```

**Structure Decision**: Use a new `src/content/microfrontends-article.ts` module and add its exported `Article` to the existing `articles` catalogue immediately after `sddArticle`. The Home page already renders the first three catalogue entries; preserve that current featured selection and ordering. The Writing page remains the full catalogue. The existing dynamic article route generates the page from catalogue entries, so no route, UI component, or style change is planned.

## Complexity Tracking

None. This is a static content update using existing typed content blocks and presentation.
