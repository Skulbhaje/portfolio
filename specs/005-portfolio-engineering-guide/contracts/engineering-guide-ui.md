# Engineering Guide UI Contract

## Route and discovery

- Public route: `/engineering/`, with trailing slash.
- Discovery link: `Read the engineering guide` on the Lab page.
- Do not add a link to the global header navigation.
- The route must be available as static HTML at root and below `/portfolio/`.

## Required content

The page exposes these visible, clearly headed topics:

1. Technology stack and each technology's role.
2. Repository map showing major paths and responsibilities.
3. Spec-Driven Development (SDD) as practiced in this repository.
4. Harness Engineering and its validation/review feedback loop.
5. Local validation, pull-request checks, and GitHub Pages deployment.

Repository-specific statements link to a relevant public source file where
helpful. The page distinguishes local checks and configured workflows from a
completed release.

## Interaction and accessibility

- Use one page-level `h1`, ordered section headings, semantic lists, and native
  links.
- Navigation and source links are keyboard reachable with the site's visible
  focus behavior.
- No hover-only controls, client-only content, or external runtime dependency.
- Existing theme, narrow viewport, and RTL behavior remain intact.
