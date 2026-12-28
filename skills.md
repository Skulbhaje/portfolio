# Spec-Driven Development Skills

Use this workflow for new features, content changes, and bug fixes in this portfolio. Keep each change tied to an explicit user need and verify the behavior that the specification promises.

## 1. Capture the request

Before editing, summarize:

- **Goal:** what the visitor or site owner needs to accomplish.
- **Audience and context:** where the change appears and who uses it.
- **Scope:** what is included and, when useful, what is explicitly excluded.
- **Constraints:** visual, accessibility, content, compatibility, and deployment requirements.

Ask a focused question if a decision materially changes the experience and cannot be inferred safely. Otherwise, state a reasonable assumption and proceed.

## 2. Write observable requirements

Turn the goal into short, testable statements. Prefer “A visitor can open a project and read its case study” over “Improve projects.”

For each requirement, identify:

- The user action or relevant state.
- The expected visible or functional result.
- Important empty, invalid, loading, or narrow-screen states.
- Keyboard and assistive-technology expectations where interaction is involved.

Keep acceptance criteria specific enough to verify manually or with an existing test/tool. Do not prescribe implementation details unless they are constraints.

## 3. Check project constraints and prior art

Before implementation:

- Read `README.md` and the relevant source files; follow applicable `AGENTS.md` instructions.
- Reuse existing components, content models, styling tokens, and interaction patterns.
- For Next.js changes, consult the relevant installed Next.js guide under `node_modules/next/dist/docs/` as required by `AGENTS.md`.
- Preserve the static-export architecture: do not introduce server-only features, APIs, middleware, or runtime services.
- Keep personal contact and profile content accurate; do not invent experience, endorsements, project outcomes, or external-service integrations.
- For public assets and learning PDFs, confirm they are appropriate to publish and that local asset paths work with the configured base path.

## 4. Plan the smallest change

Map each acceptance criterion to the files or components likely to implement it. Prefer the smallest cohesive change; avoid unrelated refactors and new dependencies.

For UI work, account for the existing design system and responsive layout. For interactive work, define focus behavior, keyboard operation, reduced-motion behavior, and persistence expectations before building.

## 5. Implement against the specification

- Keep content in the existing `src/content/` modules when it is data-driven.
- Use existing reusable components and CSS tokens before adding new abstractions or one-off styles.
- Preserve semantic HTML, heading order, visible focus, sufficient contrast, and meaningful labels and alternative text.
- Ensure links, images, and generated routes work both at the local root and under the GitHub Pages `/portfolio` base path.
- Handle invalid or unavailable states explicitly; do not silently substitute success-looking content.
- Update directly related documentation when behavior or project instructions change.

## 6. Verify acceptance criteria

Choose the smallest checks that cover the change:

```bash
npm run check
npm run build
```

Use `npm run dev` for local browser verification. Check the affected route and interactions at desktop and narrow viewport widths; keyboard-test changed controls. For static-export or asset changes, verify the generated `out/` paths and the `/portfolio` deployment base path as relevant.

Report checks that were run and any that could not be completed. Do not claim a criterion is verified based only on a successful type check or build if it requires browser or accessibility validation.

## 7. Close the loop

Summarize the user-facing result, the important implementation decisions, and verification performed. Note any remaining assumption or limitation. Keep the final change within the agreed scope.
