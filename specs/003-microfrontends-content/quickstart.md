# Quickstart: Microfrontends Article Validation

## Build and static export

From the repository root, using the existing Node.js 22+ environment:

```bash
npm run check
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
NEXT_PUBLIC_BASE_PATH=/portfolio node scripts/verify-export.mjs
```

Expected results:

- TypeScript completes without errors.
- The static build generates `out/blog/microfrontends/index.html`.
- Export verification confirms the article's title/content markers and internal links, confirms the SDD and Microfrontends Home order and preserved featured notes, and validates all existing Writing article routes.

For a local static preview, build without `NEXT_PUBLIC_BASE_PATH` and serve `out/` at `/`.

## Browser scenarios

1. Open `/portfolio/`; confirm SDD is the first featured article, Microfrontends is second, and the other currently featured note remains.
2. Activate the Microfrontends card; confirm the existing title, category, reading estimate, section contents, all section targets, and return-to-Writing navigation.
3. Open `/portfolio/writing/`; confirm all previous notes remain listed and their links still resolve.
4. Read the article at 1440px and 390px (and a smaller width if needed); confirm no page-level horizontal overflow and that sections and any flow/list blocks remain legible.
5. Use keyboard navigation through section links and back navigation. Check the article under a dark theme and RTL direction; ensure English technical identifiers and any code remain readable.
6. Confirm the article is readable when external links are not opened and no external runtime integration is required.

Record actual check and browser results in the implementation PR; do not claim deployment until the approved Pages workflow succeeds.
