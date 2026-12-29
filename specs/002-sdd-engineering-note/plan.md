# Implementation Plan: SDD Engineering Note

**Branch**: `002-sdd-engineering-note` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Publish an original, comprehensive tutorial as the first article in the existing ordered article catalogue. Reuse the static blog route and listing components; add backward-compatible, typed rich content blocks and a small theme-aware renderer for paragraphs, lists, code, workflow diagrams and references. Add a focused static regression check for first placement, article anchors and rich content.

## Technical Context

**Language/Version**: Existing TypeScript 5.9, React 19, Next.js 16.5.3, Node.js 22+  
**Primary Dependencies**: Existing dependencies only; semantic HTML and CSS  
**Storage**: Static typed content modules; no data collection  
**Testing**: TypeScript, production export, static assertions, browser checks  
**Target Platform**: GitHub Pages under `/portfolio/` and local root  
**Project Type**: Single static web application  
**Performance Goals**: No dependency additions or client hydration for new article rendering; compare article output sizes and avoid unnecessary assets  
**Constraints**: Static export, existing design tokens, valid deep links, keyboard, mobile, dark theme and RTL  
**Scale/Scope**: One new note and backwards-compatible content model/renderer

## Constitution Check

| Principle | Evidence or planned verification |
|---|---|
| I. SDD | Approved scope, clarified decisions, explicit spec, tasks and acceptance tests |
| II. Static-first | Existing generateStaticParams; export under /portfolio; no server runtime |
| III. Modular typed | Separate article data, discriminated block union and reusable renderer; existing lists consume same catalogue |
| IV. Purposeful UX | First existing note, no new global nav, preserve layout; responsive diagrams |
| V. Accessibility | Semantic lists, labelled code/diagram, section links, visible focus, original commands, RTL/theme checks |
| VI. Accuracy/privacy | Original explanatory draft, installed release docs verified, no private details or unsupported claims |
| VII. Performance | HTML/CSS only, no extra dependencies, media, or client component |
| VIII. Verification | Regression assertions defined first, tsc/build/export checks and browser verification, owner PR review |

**Pre-research gate**: PASS; no constitutional violation.  
**Post-design gate**: PASS; no exceptions, new external runtime services or template edits.

## Project Structure

### Documentation

```text
specs/002-sdd-engineering-note/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/article-ui.md
├── quickstart.md
├── checklists/requirements.md
└── tasks.md
```

### Source code

```text
src/
├── app/blog/[slug]/page.tsx
├── components/article-content.tsx
├── content/articles.ts
├── content/sdd-article.ts
└── styles/globals.css
scripts/
└── verify-export.mjs
README.md
```

**Structure Decision**: Preserve current Home and Writing pages, which already consume ordered article data. The SDD entry is first; old notes keep their current body format. Enrich only the shared detail renderer. Extend static checks to cover the new route and check first links/anchors.

## Complexity Tracking

None. The typed richer content is necessary for structured commands and accessible diagrams; no new frameworks or markdown parser.
