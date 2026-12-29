import type { Article } from "./articles";

export const sddArticle: Article = {
  slug: "spec-driven-development",
  title: "Spec-Driven Development: From Requirements to Production",
  category: "Engineering",
  minutes: 17,
  summary: "A practical, end-to-end GitHub Spec Kit walkthrough, from installing the tools and writing a constitution to specifying, implementing, verifying and releasing a real portfolio feature.",
  sections: [
    {
      title: "Why Spec-Driven Development?",
      body: "Spec-Driven Development (SDD) is an approach to software delivery in which specifications guide the implementation. Instead of giving an AI agent a vague prompt and immediately accepting generated code, you agree on the problem, expected behavior, constraints and measurable outcomes first. The specification becomes a shared reference that the developer, product owner, reviewer and AI assistant can use throughout the feature.",
      blocks: [
        { type: "paragraph", text: "SDD is not a replacement for engineering judgement, Agile, testing or code review. It makes those practices more explicit. Traditional prompt-first development can be useful for exploration, but production features benefit from a traceable chain of decisions and evidence. The specification is a living document: if the desired behavior changes, update the spec, revisit affected plan decisions and tasks, and then implement the change." },
        { type: "paragraph", text: "Our running example is deliberately real: add this very Engineering Note to my existing portfolio, make it the first note on Home and Writing, and teach Spec Kit from installation to production. We will carry the same feature through every step. The project already uses Next.js, TypeScript, GitHub Pages and GitHub Copilot; the tutorial does not require building a new application." },
        { type: "flow", label: "The delivery lifecycle: what each phase contributes", steps: [
          { title: "Install and establish governance", description: "Configure Spec Kit and define project-wide rules in constitution.md." },
          { title: "Specify and clarify", description: "Translate the owner's request into testable behavior and recorded decisions." },
          { title: "Plan and review requirements", description: "Select the architecture, assess risks and validate the requirements." },
          { title: "Tasks and analyze", description: "Break the scope into verifiable tasks and detect inconsistencies." },
          { title: "Implement and converge", description: "Build against the tasks, verify behavior and close any remaining gaps." },
          { title: "Review and production release", description: "Review evidence, merge with authorization and verify deployment." }
        ] },
        { type: "paragraph", text: "The key distinction is simple: the spec describes what and why; the plan describes how; the tasks describe the work; the tests and review provide evidence that the result is correct." }
      ]
    },
    {
      title: "Step 1 — Install and initialize Spec Kit",
      body: "GitHub Spec Kit provides an AI-assisted workflow, templates, scripts and skills for structured software development. Specify is its command-line tool. For the version used by this portfolio (1.5.1), the official setup requires Python 3.11 or newer, uv, Git for the branching workflow, and a supported coding agent such as GitHub Copilot. Install Git, Python, uv and your editor's Copilot integration using their official instructions for your operating system.",
      blocks: [
        { type: "code", label: "Terminal — verify prerequisites and install the matching version", text: "python --version\ngit --version\nuv --version\nuv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v1.5.1\nspecify version" },
        { type: "paragraph", text: "The pinned installation above is intentional: it matches the project setup documented here. The regular installation command in the official guide is uv tool install specify-cli. If you already have Specify installed, inspect the installed version before replacing it. Use the official installation guide for updates, Windows-specific setup or a different coding agent." },
        { type: "code", label: "Terminal — only for a new project", text: "specify init my-portfolio --integration copilot\ncd my-portfolio" },
        { type: "paragraph", text: "Our example is an existing Git repository, not an empty folder. If you were initializing an existing portfolio for the first time, start from a clean, reviewed Git state or backup branch, run the following in the project root and review the generated changes. The force flag acknowledges initialization in a non-empty directory; it is not something to run casually against uncommitted work. For this actual feature, Spec Kit is already installed, so we do not reinitialize." },
        { type: "code", label: "Terminal — existing repository, first initialization only (Bash)", text: "git status\nspecify init --here --force --integration copilot --script sh" },
        { type: "list", items: [
          ".specify/memory/constitution.md — the permanent project rules.",
          ".specify/templates/ — default structures for specs, plans and tasks.",
          ".specify/scripts/ — helpers for resolving templates and setting up features.",
          ".github/skills/ — the installed Copilot skills for Spec Kit.",
          "specs/ — feature-specific documents created as you work."
        ] },
        { type: "paragraph", text: "Open the repository in VS Code and open Copilot Chat in Agent mode. Run the Spec Kit slash skills in the coding agent's chat, one at a time, rather than typing them into a shell. Agent-specific invocation syntax can differ; if your agent does not expose a slash command, invoke its corresponding installed skill. Shell commands such as npm and specify belong in the terminal." }
      ]
    },
    {
      title: "Step 2 — Write the project constitution",
      body: "The constitution is the project's engineering agreement. It describes permanent rules, not the requirements of one individual feature. It helps the AI and the team make consistent decisions when planning, writing or reviewing code. Create it once per project, review amendments deliberately, and do not recreate or weaken it to make an individual feature easier.",
      blocks: [
        { type: "code", label: "Agent chat — constitution prompt for the portfolio", text: "/speckit-constitution Establish portfolio principles:\n- Static-export Next.js with GitHub Pages compatibility.\n- Modular, typed, reusable components and editable content.\n- Responsive, accessible design and verified content.\n- Privacy, performance, regression checks and owner-approved releases.\n- Record governance, amendment process and semantic versioning." },
        { type: "paragraph", text: "Review the generated file at .specify/memory/constitution.md. A principle should be actionable and testable. For example, 'use good code' is vague, whereas 'every application change must pass TypeScript, the production build and the static export verifier' creates a verifiable gate. Here is a short illustrative extract of the rules relevant to this feature:" },
        { type: "code", label: "Example constitution excerpt — Markdown", text: "# Engineering Portfolio Constitution\n\n## Core Principles\n### I. Static-first architecture\nThe website MUST statically export under /portfolio/.\nNo persistent backend is required.\n\n### II. Modular engineering\nContent MUST have one source of truth.\nReuse the existing article layout and typed components.\n\n### III. Verification\nChanges MUST pass checks, build and export validation.\n\n## Governance\nReview amendments and releases with the site owner." },
        { type: "paragraph", text: "The actual portfolio constitution is more comprehensive: it also covers SDD, UX, accessibility, localization, verified content, privacy, performance, and safe releases. Its version 1.0.0 is already adopted in this repository, so this feature reads it rather than writing a new constitution. The extract above is a teaching example, not a replacement." },
        { type: "links", items: [{ label: "Read the actual portfolio constitution", href: "https://github.com/Skulbhaje/portfolio/blob/main/.specify/memory/constitution.md" }] }
      ]
    },
    {
      title: "Step 3 — Specify what the feature must do",
      body: "The specify stage converts the original request into a feature specification. Describe the user, the capability, the value, the expected behavior and exclusions. Avoid prescribing components, CSS or libraries here unless an existing constraint demands them. The result should give a reader enough information to decide whether the delivered feature is correct without inspecting the implementation.",
      blocks: [
        { type: "code", label: "Agent chat — specify the exact article feature", text: "/speckit-specify Add an original, in-depth Engineering Note called Spec-Driven Development: From Requirements to Production. Show it first in Home and Writing. Explain installation, constitution and every SDD stage through production, using this note itself as one continuous example. Keep existing notes and the portfolio design." },
        { type: "paragraph", text: "The enabled Git extension creates a numbered feature branch for the specification. In this project, the feature is 002-sdd-engineering-note. The agent resolves the spec template, creates the feature directory, writes spec.md and generates a built-in requirements-quality checklist. The branch and feature directory normally share a meaningful name in this repository, but the active feature pointer identifies the actual directory." },
        { type: "code", label: "Example extract — the specification, not application code", text: "User story: As a visitor, I want to discover the SDD note first\nso I can learn the complete process.\n\nFR-002: The SDD note MUST be first in Home and Writing.\nExisting notes MUST remain available.\n\nAcceptance scenario:\nGiven I am on the Writing page,\nwhen the list loads,\nthen the first note opens the SDD tutorial." },
        { type: "paragraph", text: "Repeat that pattern for the complete tutorial, direct article navigation, all current themes, narrow screens, existing note compatibility and clear release status. Requirements are the source of truth; acceptance scenarios describe observable results; success criteria let reviewers measure completion." }
      ]
    },
    {
      title: "Step 4 — Clarify the requirements with the owner",
      body: "Clarification is the point where the agent asks focused questions instead of silently guessing. Ask only questions that materially affect the feature. In the actual conversation for this note, the owner was asked about placement, content depth and which example the tutorial should follow.",
      blocks: [
        { type: "code", label: "Agent chat — identify unresolved requirements", text: "/speckit-clarify Focus on article placement, tutorial depth, the continuous example, and whether the existing page layout should be preserved." },
        { type: "list", items: [
          "Placement: should this be in existing Engineering Notes or a separate navigation page? Decision: keep it first in the existing notes; apply first placement to both Home and Writing.",
          "Depth: a short overview or full tutorial? Decision: in-depth, from installation and writing the constitution through Requirements to Production.",
          "Example: several unrelated demonstrations or one continuous feature? Decision: use one example throughout, namely the creation of this note."
        ] },
        { type: "paragraph", text: "Record accepted decisions in the Clarifications section of spec.md. The specification now has a clear scope: add one note, retain the existing information architecture and teach a complete workflow. This prevents the implementation from creating an unwanted separate page or redesigning the homepage. If a high-impact question remains unanswered, stop and clarify rather than treating a recommendation as approval." }
      ]
    },
    {
      title: "Step 5 — Plan how to implement it",
      body: "The plan is where engineering design begins. Read the approved specification, constitution and existing code. Inspect the current architecture before introducing new modules or dependencies. Record the technical choices, alternatives, impacted files, risks, compatibility and tests. The Constitution Check is a gate before research and again after design.",
      blocks: [
        { type: "code", label: "Agent chat — plan within the existing architecture", text: "/speckit-plan Reuse the existing ordered articles catalogue and static blog route. Add the note first. Extend the typed content model to support headings, plain-text commands, lists, workflow diagrams and reference links. Keep existing notes compatible. Use current CSS tokens and no new packages. Validate links, responsiveness, keyboard and static export." },
        { type: "flow", label: "Technical architecture for this feature", steps: [
          { title: "Content source", description: "src/content/sdd-article.ts contains the new tutorial; src/content/articles.ts holds the ordered catalogue and typed model." },
          { title: "Discovery", description: "Home consumes the first three entries; Writing lists all entries. Insert the new article first instead of duplicating cards." },
          { title: "Article renderer", description: "The existing generated blog route renders section content through a reusable component; code and diagrams are semantic HTML." },
          { title: "Static output", description: "Generate a new article route during the build; check its anchors, listing order and assets under /portfolio." }
        ] },
        { type: "list", items: [
          "plan.md records the architecture, technology constraints and Constitution Check.",
          "research.md records decisions and alternatives, such as why a third-party Markdown renderer is unnecessary.",
          "data-model.md defines Article, ArticleSection and typed content blocks.",
          "contracts/article-ui.md describes the public route, listing placement, section anchors and compatibility behavior.",
          "quickstart.md describes repeatable commands and browser acceptance scenarios."
        ] },
        { type: "paragraph", text: "The plan intentionally leaves existing navigation and deployment workflows untouched. A single ordered content source controls display order, allowing both pages to show the note first without maintaining two sets of article data. That is a concrete example of how constitutional principles guide an implementation decision." }
      ]
    },
    {
      title: "Step 6 — Check the quality of the requirements",
      body: "The built-in requirements checklist generated during specify checks the specification for completeness and clarity. Spec Kit also supports a dedicated checklist skill for a particular concern. The difference is important: a good requirements checklist does not prove the application works; it proves the requirements are sufficiently clear to implement and test.",
      blocks: [
        { type: "code", label: "Agent chat — optional focused requirements checklist", text: "/speckit-checklist Review the tutorial's accuracy, one-example consistency, first-listing placement, mobile readability, accessibility and release criteria." },
        { type: "list", items: [
          "Is first placement explicitly defined for both existing listings?",
          "Do requirements cover installation, constitution, planning, testing, review and release?",
          "Are the single example and its expected results consistently defined?",
          "Are mobile, keyboard, theme and RTL expectations clear and verifiable?",
          "Does the spec distinguish a successful local build from a deployed site?"
        ] },
        { type: "paragraph", text: "In our feature, checklists/requirements.md records the reviewed built-in quality checklist. A custom checklist, if generated, is a reviewer-owned artifact: a human reviews each item and checks it only when the requirement's quality is established. Do not mark all boxes simply to make implementation proceed." }
      ]
    },
    {
      title: "Step 7 — Break the plan into implementation tasks",
      body: "A plan describes the approach, but tasks describe the concrete work. A good task is small enough to review, points to a file or test, traces to a user story or requirement, and has a verifiable result. Order foundational and dependent work correctly. The task list lets an agent implement a large feature in controlled increments.",
      blocks: [
        { type: "code", label: "Agent chat — create tasks from the plan", text: "/speckit-tasks" },
        { type: "code", label: "Representative excerpt from tasks.md for this feature", text: "- [ ] T003 Add regression assertions before implementation.\n- [ ] T004 [US1] Define typed article and content blocks.\n- [ ] T005 [US1] Add the SDD note first in the catalogue.\n- [ ] T006 [US2] Write the in-depth guide with one example.\n- [ ] T007 [US2] Render code, lists and diagrams.\n- [ ] T008 [US3] Apply responsive, accessible styles.\n- [ ] T009 Run TypeScript, build and static export checks.\n- [ ] T010 Verify mobile, keyboard, dark theme and RTL." },
        { type: "paragraph", text: "T003 deliberately comes before the code: the regression check should fail against the old site because the note does not exist. US1, US2 and US3 link work to discoverability, learning and accessible reading. Tasks marked complete must represent work actually performed; they are not just a progress percentage generated by the agent." }
      ]
    },
    {
      title: "Step 8 — Analyze consistency before coding",
      body: "The analyze skill performs a read-only consistency review of spec.md, plan.md and tasks.md. It looks for missing requirements, contradictory plans, vague statements, uncovered acceptance criteria, duplicated work and constitutional violations. This is where you can find a design error before paying the cost of implementing it.",
      blocks: [
        { type: "code", label: "Agent chat — cross-check feature artifacts", text: "/speckit-analyze" },
        { type: "paragraph", text: "Consider FR-002: the note must appear first on Home and Writing while existing notes stay available. The plan says the ordered articles catalogue is shared. T005 inserts the new entry first, and T009 verifies both lists and the older notes. This chain is explicit. If a task only added the new page but did not establish discovery from Home, the analysis would identify missing coverage." },
        { type: "flow", label: "Traceability for one real requirement", steps: [
          { title: "FR-002 — Requirement", description: "First SDD note on Home and Writing; retain existing articles." },
          { title: "Plan — Design decision", description: "Use one ordered articles catalogue, shared by both listings." },
          { title: "T005 — Implementation", description: "Insert one article entry at the start of the catalogue." },
          { title: "T009 — Evidence", description: "Validate first links, required route and existing notes in the exported HTML." }
        ] },
        { type: "paragraph", text: "If analysis finds a gap, update the appropriate spec, plan or tasks after reviewing the proposed correction. Analyze does not automatically alter code or requirements. Proceed to implementation only when blocking inconsistencies are resolved." }
      ]
    },
    {
      title: "Step 9 — Implement and verify",
      body: "Implementation is now guided by the reviewed spec, plan and tasks. The agent uses the existing code as context, works in dependency order and records the tasks it actually completes. The owner does not need to dictate each line of code, but still reviews decisions and verifies the behavior.",
      blocks: [
        { type: "code", label: "Agent chat — implement the approved tasks", text: "/speckit-implement" },
        { type: "paragraph", text: "For this note, the original article entries accepted a title and paragraph per section. The implementation keeps that shape valid and adds optional typed blocks for additional text, lists, commands, workflow diagrams and references. The result remains statically rendered, with no new library or browser-side state. A reusable renderer keeps article data separate from UI markup." },
        { type: "code", label: "Illustrative TypeScript — ordered content catalogue", text: "import { sddArticle } from './sdd-article';\n\nexport const articles = [\n  sddArticle,\n  // existing engineering notes remain here\n];\n\n// Existing Home page: articles.slice(0, 3)\n// Existing Writing page: articles.map(...)\n// Existing blog route: generateStaticParams()" },
        { type: "paragraph", text: "A regression test is valuable when it detects a real missing capability. Before adding the article, the new static assertions should fail because its route and first listing links are absent. After implementation, the same assertions must pass without weakening them. Use real browser checks to supplement compilation and static file checks." },
        { type: "code", label: "Terminal — project-specific production validation (Bash)", text: "npm ci\nnpm run check\nNEXT_PUBLIC_BASE_PATH=/portfolio npm run build\nNEXT_PUBLIC_BASE_PATH=/portfolio node scripts/verify-export.mjs" },
        { type: "list", items: [
          "TypeScript confirms that the new article shape and renderer agree.",
          "Production build proves the article can be statically exported.",
          "The export verifier checks the SDD route, listing order, section links, original articles and existing local assets.",
          "Browser checks cover desktop, narrow mobile, contents navigation with a keyboard, dark theme and right-to-left layout."
        ] }
      ]
    },
    {
      title: "Step 10 — Converge and close remaining gaps",
      body: "A completed task list is not sufficient by itself. Convergence checks the current implementation against the specification, plan and tasks. The installed Spec Kit converge skill appends traceable tasks for remaining unbuilt work; it does not rewrite the specification or directly repair the application. Run it after implementation and use implement again for any appended tasks.",
      blocks: [
        { type: "code", label: "Agent chat — converge, then repeat only if required", text: "/speckit-converge\n# If remaining tasks are reported, run /speckit-implement\n# Then run /speckit-converge again." },
        { type: "paragraph", text: "For our note, imagine the website build passes, but a narrow-screen browser check discovers that a long installation command forces the page wider than the viewport. That is still a gap against the responsive success criterion. Add a traceable remediation task, correct command wrapping without changing the command text, then rerun the failed browser scenario and export checks. A converged report means the assessed buildable requirements are satisfied; it is not automatic approval to publish." },
        { type: "paragraph", text: "Be careful to distinguish analyze from converge. Analyze compares the intended artifacts before implementation; converge compares the actual code against those artifacts after implementation. Neither replaces code review, accessibility evaluation or independently reproducing critical tests." }
      ]
    },
    {
      title: "Step 11 — Review, merge and deploy to production",
      body: "The final phase is controlled release. Create a focused pull request from the numbered feature branch to the publishing branch. A strong PR explains what was built, links to the feature spec, states what was not changed, includes the actual validation results and identifies anything still requiring review. The site owner reviews the code and article together.",
      blocks: [
        { type: "code", label: "Terminal — example Git workflow after implementation and review of the diff", text: "git status\ngit diff\ngit add src/ scripts/verify-export.mjs specs/002-sdd-engineering-note/ README.md\ngit commit -m 'Add in-depth Spec-Driven Development engineering note'\ngit push -u origin 002-sdd-engineering-note\n# Open a pull request from the feature branch to main." },
        { type: "paragraph", text: "A connected coding agent may use repository tools to create the commit and PR instead of terminal Git operations; the outcome is the same: an isolated, reviewable change. Do not run these commands blindly when an agent has already committed the feature. Inspect the branch and ensure the files staged for the PR are only the approved scope." },
        { type: "flow", label: "From pull request to the published portfolio", steps: [
          { title: "Pull request review", description: "Review specification, the code, article accuracy and actual test evidence. PR validation should never publish the site." },
          { title: "Owner-authorized merge", description: "Merge to main only after approval and required checks pass." },
          { title: "GitHub Actions", description: "Build, validate and deploy the static artifact through the configured Pages workflow." },
          { title: "Live smoke test", description: "Check Home, Writing and the new article at the deployed /portfolio URL. If deployment fails, report and fix it through a reviewed change." }
        ] },
        { type: "paragraph", text: "This article's feature is complete for review when it satisfies its acceptance scenarios and the checks recorded in the PR. Production release requires a successful authorized merge and Pages deployment. A passing local build, an open PR or a pending workflow is not proof the new note is live." }
      ]
    },
    {
      title: "What the repository contains after this exercise",
      body: "The specification and design documents remain alongside the code. This creates a durable explanation of why the change exists and how another engineer can verify it later. The constitution is shared by all features. The current feature pointer is machine-local and should not be committed.",
      blocks: [
        { type: "code", label: "Repository artifacts — the running example", text: ".specify/\n  memory/constitution.md\n  templates/\n.github/skills/\nspecs/002-sdd-engineering-note/\n  spec.md\n  checklists/requirements.md\n  plan.md\n  research.md\n  data-model.md\n  contracts/article-ui.md\n  quickstart.md\n  tasks.md\nsrc/content/\n  articles.ts\n  sdd-article.ts\nsrc/components/article-content.tsx\nsrc/app/blog/[slug]/page.tsx\nscripts/verify-export.mjs" },
        { type: "list", items: [
          "constitution.md — long-lived rules and governance.",
          "spec.md — desired behavior, owner decisions, requirements and acceptance criteria.",
          "plan.md, research.md and data-model.md — technical decisions, alternatives and content design.",
          "contracts/ and quickstart.md — public behavior and repeatable verification procedures.",
          "tasks.md — ordered work and completion state; use convergence for remaining work."
        ] },
        { type: "links", items: [
          { label: "Feature specification and planning artifacts in this portfolio", href: "https://github.com/Skulbhaje/portfolio/tree/main/specs/002-sdd-engineering-note" },
          { label: "Article data source in the portfolio", href: "https://github.com/Skulbhaje/portfolio/blob/main/src/content/sdd-article.ts" }
        ] }
      ]
    },
    {
      title: "Make SDD practical for engineering teams",
      body: "For a senior engineer, the value of Spec Kit is not the number of Markdown files. It is the ability to align product decisions, technical design, implementation and evidence. Keep the specification focused on user value, use the existing architecture when it meets the need, make risk and trade-offs explicit, and review the output of the agent rather than treating it as authoritative.",
      blocks: [
        { type: "list", items: [
          "Use the full workflow for meaningful feature work, cross-team integrations, architecture-impacting changes and releases with complex acceptance criteria.",
          "For small content corrections, use a proportional documented brief and appropriate checks when the project's constitution allows it.",
          "Treat requirements and tests as living artifacts: if scope changes, update the spec and impacted plan/tasks before modifying code.",
          "Ask for human input when choices change scope, privacy, architecture, cost or user experience. Don't ask for approval for every trivial implementation detail.",
          "Do not expose confidential client data or credentials in prompts, specs, commits or a public portfolio.",
          "Keep CI and release verification independent of AI-generated claims; record what was actually tested and what remains pending."
        ] },
        { type: "paragraph", text: "Start with one small real feature, as this article demonstrates. The repeatable loop is specify the outcome, clarify, plan, review quality, break down tasks, analyze, implement, converge, and release with evidence. When the next engineer can understand the reason for a decision and independently verify its behavior, the process has delivered real value." }
      ]
    },
    {
      title: "Official references and further reading",
      body: "Spec Kit evolves. These official materials are pinned to the version used for this walkthrough (v1.5.1), so the installation instructions, Copilot syntax and described lifecycle can be checked against the actual release. For newer versions or other agents, consult the corresponding official version documentation.",
      blocks: [
        { type: "links", items: [
          { label: "GitHub Spec Kit v1.5.1 — official repository and quick start", href: "https://github.com/github/spec-kit/blob/v1.5.1/README.md" },
          { label: "Installation and prerequisites", href: "https://github.com/github/spec-kit/blob/v1.5.1/docs/installation.md" },
          { label: "Using Spec Kit in an existing project", href: "https://github.com/github/spec-kit/blob/v1.5.1/docs/how-to/existing-projects.md" },
          { label: "Complete Spec-Driven Development walkthrough", href: "https://github.com/github/spec-kit/blob/v1.5.1/docs/quickstart.md" }
        ] }
      ]
    }
  ]
};
