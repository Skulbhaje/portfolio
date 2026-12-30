# Portfolio architecture

The site is a Next.js App Router application using React, strict TypeScript,
custom CSS tokens and static export to GitHub Pages. Node is used for development,
build and tests only. The published artifact is HTML, CSS, JavaScript, fonts,
media and documents; there is no persistent server or application database.

```mermaid
flowchart TD
    A[Owner requirements / Spec Kit] --> B[Typed content modules]
    B --> C[Route composition and reusable components]
    D[Theme tokens and accessibility preferences] --> C
    C --> E[Next.js static export / out]
    E --> F[Validation harness]
    F --> G[Owner-reviewed main release]
    G --> H[GitHub Pages /portfolio]
```

## Ownership by directory

| Path | Responsibility |
|---|---|
| `src/app/` | Route composition, static route generation, metadata |
| `src/components/` | Reusable UI, shell, interaction, PDF reader, language selector |
| `src/content/` | Authoritative typed profile, projects, articles, learning resources and navigation |
| `src/lib/` | Shared utilities, theme/preferences, local audio |
| `src/styles/globals.css` | Tokens, accessible responsive layouts and component styles |
| `public/` | Approved local images, media, documents and fonts/assets |
| `scripts/`, `tests/` | Build preparation, source and export validation, test support |
| `.specify/`, `specs/` | Governance, tooling and feature-specific SDD artifacts |
| `.github/workflows/` | PR validation and approved deployment |

## Architectural constraints

- `next.config.ts` uses static export and trailing slashes. Generate dynamic
  article/resource paths with their content catalogue; use configured base path
  for direct media/download URLs and Next navigation for internal links.
- Prefer server components for static rendering; add client components only for
  interactivity. An App Router backend/API, middleware/proxy, server action,
  database or secret-dependent request violates the hosting contract.
- Keep the content data independent of its reusable renderer. Existing Home
  and Writing ordering, article anchors and PDF resource catalogue are checked
  by `scripts/verify-export.mjs`.
- Preserve local fonts, theme tokens, accessible navigation, RTL support and
  opt-in external machine translation. Media and PDF worker assets are local.
- `npm run validate` validates the production export at /portfolio. The artifact
  deployed by Pages is the same tested `out/` directory. No design changes belong
  in tooling-only work.
