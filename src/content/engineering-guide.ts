export const engineeringGuide = {
  technologies: [
    {
      name: "Next.js App Router 16.5.3",
      role: "Routes and static delivery",
      description:
        "Route files live under src/app. The production build renders the site's pages to static files for GitHub Pages.",
    },
    {
      name: "React 19.2.7",
      role: "Composable UI",
      description:
        "Pages are composed from reusable components. Browser-side React is used where an experience needs interaction; static content stays server-rendered.",
    },
    {
      name: "TypeScript 5.9.3",
      role: "Typed content and interfaces",
      description:
        "Strict types make content shapes and component contracts explicit. The typecheck is part of the validation gate.",
    },
    {
      name: "Custom CSS",
      role: "Tokens, themes, and responsive layout",
      description:
        "Shared CSS variables define colors and surfaces across themes, while responsive CSS adapts layouts to different screens.",
    },
    {
      name: "Local fonts and Lucide React",
      role: "Typography and interface icons",
      description:
        "Inter, Space Grotesk, and Atkinson Hyperlegible are served locally. Lucide React supplies the existing icon set.",
    },
    {
      name: "Node.js 22+, npm, and PDF.js 6.5.438",
      role: "Build and supporting tools",
      description:
        "Node and npm run project scripts and checks. PDF.js and its matching local worker power the learning-resource reader.",
    },
  ],
  repositoryAreas: [
    {
      path: "src/app/",
      responsibility: "Route entry points, page composition, metadata, and static route generation.",
    },
    {
      path: "src/components/",
      responsibility: "Reusable interface, shared shell, accessibility controls, and interactive features.",
    },
    {
      path: "src/content/",
      responsibility: "Typed source of truth for profile, projects, writing, learning resources, and navigation.",
    },
    {
      path: "src/lib/",
      responsibility: "Shared utilities, theme and preference logic, and local audio behavior.",
    },
    {
      path: "src/styles/globals.css",
      responsibility: "Global design tokens, themes, component styles, and responsive layouts.",
    },
    {
      path: "public/",
      responsibility: "Public local images, media, learning PDFs, and reader assets.",
    },
    {
      path: "scripts/ and tests/",
      responsibility: "Build preparation, policy checks, static-export verification, and automated tests.",
    },
    {
      path: ".specify/ and specs/",
      responsibility: "Engineering rules, Spec Kit workflows, and feature-specific requirements and plans.",
    },
    {
      path: ".github/workflows/",
      responsibility: "Read-only pull-request validation and the separately gated GitHub Pages release.",
    },
  ],
  sddStages: [
    {
      title: "Specify the outcome",
      description:
        "Capture the user, need, scope, edge cases, and acceptance criteria in a feature spec before changing the product.",
    },
    {
      title: "Plan against project rules",
      description:
        "Research the repository, record design decisions, and check the plan against the portfolio constitution.",
    },
    {
      title: "Break work into traceable tasks",
      description:
        "Create ordered tasks with concrete file paths and verification steps so each change maps back to the requested outcome.",
    },
    {
      title: "Implement and verify",
      description:
        "Use the approved tasks as the implementation boundary, run the checks, and update task status only when the work is verified.",
    },
  ],
  harnessPractices: [
    {
      title: "Rules before edits",
      description:
        "AGENTS.md, the constitution, coding standards, and security guidance define the static-site, privacy, accessibility, and review boundaries.",
    },
    {
      title: "A repeatable feedback loop",
      description:
        "npm run validate runs policy lint, typecheck, unit tests, production export, integration checks, and browser tests fail-fast.",
    },
    {
      title: "Human-controlled release",
      description:
        "Pull-request CI is read-only and does not deploy. The Pages workflow validates the publishing branch, while review and release remain owner-controlled.",
    },
  ],
  deliveryStages: [
    {
      title: "Local change",
      description: "Work from the spec and tasks, then run npm run validate.",
    },
    {
      title: "Pull request",
      description: "Read-only CI repeats validation; it has no Pages deployment job.",
    },
    {
      title: "Owner review",
      description: "Review the diff and evidence before an authorized merge to main.",
    },
    {
      title: "Pages release",
      description: "A main-branch push or authorized manual run validates and uploads the out/ static export to GitHub Pages at /portfolio/.",
    },
    {
      title: "Verify the live route",
      description: "After a successful deployment, smoke-test the published site; a local build alone is not a release.",
    },
  ],
  references: [
    {
      label: "README and project setup",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/README.md",
    },
    {
      label: "Pinned package versions and scripts",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/package.json",
    },
    {
      label: "Architecture",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/docs/architecture.md",
    },
    {
      label: "Harness Engineering workflow",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/docs/harness.md",
    },
    {
      label: "Project constitution",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/.specify/memory/constitution.md",
    },
    {
      label: "Validation command",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/scripts/validate.sh",
    },
    {
      label: "Pull-request checks",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/.github/workflows/ci.yml",
    },
    {
      label: "GitHub Pages workflow",
      href: "https://github.com/Skulbhaje/portfolio/blob/main/.github/workflows/pages.yml",
    },
  ],
} as const;
