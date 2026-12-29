# Shailendra Kulbhaje Engineering Portfolio Constitution

## Core Principles

### I. Specification-Driven Development (NON-NEGOTIABLE)

- Every new feature, behavior change, or defect fix MUST start with a clearly scoped
  user story, requirements, measurable success criteria, and verifiable acceptance
  scenarios. Identify affected routes, edge cases, dependencies, and non-goals.
- Use Spec Kit artifacts in `specs/` as the source of truth for intended behavior.
  A plan MUST pass its Constitution Check before implementation; tasks MUST trace
  to requirements and acceptance criteria. Resolve scope or design ambiguities
  before coding. Small content or documentation corrections MAY use a proportional
  documented change brief with explicit verification instead of a full feature spec.
- Deliver the smallest useful increment. Do not introduce speculative features,
  unrelated refactors, new dependencies, or architectural changes without a
  documented need and owner approval where the change is material.

**Rationale:** Traceable requirements keep human and AI-assisted changes aligned with
the site owner's intent and prevent unnecessary complexity.

### II. Static-First Architecture & Deployment Compatibility (NON-NEGOTIABLE)

- The portfolio MUST remain a statically exported, publicly browsable Next.js site
  on GitHub Pages. Every public route MUST build at compile time; dynamic route
  segments MUST have a finite, generated set of paths.
- Do not add runtime server APIs, middleware, databases, authentication, server
  actions, or services that require a persistent Node.js server. A different hosting
  model or backend requires an approved constitutional amendment.
- The site MUST work both at the development root and under the deployed
  `/portfolio` base path, including direct route loads, internal links, images,
  fonts, downloads, PDF readers, and trailing slashes.
- Use server components for static rendering by default; limit client components to
  necessary browser behavior. Essential content and navigation MUST remain available
  when optional interactive or external integrations fail.

**Rationale:** Static delivery is the project's hosting contract and reduces
operational cost, complexity, and availability risk.

### III. Modular, Typed & Maintainable Engineering

- Store editable profile, projects, experience, skills, recommendations, writing,
  learning resources, languages and navigation in their appropriate
  `src/content/` modules. Each content item MUST have one authoritative source;
  shared UI MUST consume it instead of duplicating facts or URLs.
- Keep route files in `src/app/` focused on page composition and metadata; put
  reusable UI and interactions in `src/components/`, shared utilities and
  preference logic in `src/lib/`, and reusable styling in `src/styles/`.
  Extend suitable existing components and tokens before creating new ones.
- Use strict, explicit TypeScript contracts and predictable component interfaces.
  Avoid unchecked `any`, duplicated logic, unnecessary global state, large
  feature-spanning components, and disabling compiler checks to hide errors.
- Add dependencies only when they solve a documented problem better than existing
  platform or project capabilities. Review licensing, maintenance, security,
  bundle cost, and static-export compatibility; commit the matching lockfile.
- Update the README when content paths, public configuration or development
  commands change. Keep generated build output and PDF.js distribution assets
  out of source control.

**Rationale:** The owner must be able to update the portfolio without editing the
same information in multiple places or depending on avoidable infrastructure.

### IV. Purposeful, Original & Responsive User Experience

- Prioritize recruiters and hiring managers evaluating senior software engineering
  capability, as well as visitors exploring projects and learning resources.
  The homepage MUST communicate professional identity, core value, selected work,
  experience, and clear next actions without unnecessary visual clutter.
- Preserve the owner's approved information architecture and original visual
  identity. Use existing local typography, theme/accent tokens, spacing, cards,
  and navigation patterns. A feature MUST support the existing themes rather than
  hard-code colors for one theme.
- All page designs MUST adapt to small mobile, tablet, and desktop screens without
  unintended horizontal scrolling, clipped text, overlap, or inaccessible content.
  Important actions MUST be easy to locate and operate without hover.
- Do not add autoplaying carousels, distracting motion, audio, or dense decorative
  homepage sections without explicit owner approval. Keep detailed technical
  skills in the About skills tab; a homepage skills wall or carousel requires a new
  approved design decision. Motion MUST communicate useful feedback and respect
  reduced-motion preferences.
- Original visuals and honest project representations MUST take precedence over
  copying third-party interfaces or proprietary artwork.

**Rationale:** A coherent, restrained experience makes evidence of engineering
ability easier to discover and keeps the site professional across devices.

### V. Accessibility & Inclusive Language Support (NON-NEGOTIABLE)

- New or changed UI MUST target WCAG 2.2 AA: semantic landmarks and headings,
  meaningful accessible names, keyboard-operable controls, visible focus, contrast,
  useful alternative text, and correct dialog focus management. Automated checks
  alone do not establish conformance; verify affected flows manually as well.
- Respect existing accessibility settings, text scaling, readable fonts, contrast,
  reduced motion, themes and local preferences. Do not create keyboard traps or
  color-only indications.
- English is the canonical content language. Preserve the site-wide language
  selector and opt-in machine translation, including supported RTL directions.
  New text and layouts MUST work with longer translated strings and RTL;
  protected names, code, and technical identifiers MUST not be misleadingly
  translated.
- If translation is unavailable or declined, the original English site MUST
  remain usable. Clearly distinguish machine translation, external proxy
  limitations, and original-language PDFs, videos and images; never claim
  complete human-reviewed localization without evidence.
- Provide accessible controls and text alternatives or captions/transcripts
  where applicable for newly published media. Provide a direct, accessible
  download for documents and usable fallback messaging when a reader fails.

**Rationale:** The portfolio is intended for an international audience and must
remain usable regardless of language, device, or interaction preference.

### VI. Verified Content, Privacy, Security & Responsible Integrations

- Public claims MUST reflect the owner's verified résumé, supplied materials,
  repository or approved information. Never fabricate employment, experience,
  credentials, endorsements, client outcomes, links, or skill proficiency.
  Distinguish foundational knowledge, ongoing learning, professional work and
  independent projects. Label conceptual previews and draft writing accurately.
- Publish only materials the owner is authorized to share. Keep confidential
  banking/client information, internal screenshots, proprietary code, secrets,
  private documents, and unapproved third-party assets out of the public repo and
  generated output. Preserve the exact supplied meaning and attribution of
  recommendations; do not reconstruct omitted text.
- Display only owner-approved public contact details. Never embed credentials,
  API keys, tokens, or undisclosed tracking. Store preferences locally by default;
  do not introduce data collection, analytics, cookies, or external services
  without a documented purpose, privacy review and owner approval.
- Optional external scripts MUST load only after the applicable opt-in and degrade
  gracefully on failure. Use verified HTTPS destinations and safe external-link
  handling. Prefer self-hosted approved assets and preserve required attribution.
- Learning PDFs MUST be authorized for public redistribution and remain
  downloadable unchanged. The in-site reader MUST use locally served,
  version-matched PDF.js assets, expose meaningful errors, and preserve download
  access even when rendering fails.

**Rationale:** The portfolio represents the owner professionally and is publicly
accessible; accuracy, confidentiality, and visitor trust are mandatory.

### VII. Performance & Reliability by Design

- Prefer lightweight, locally hosted optimized assets, responsive imagery,
  reserved media dimensions, and local fonts. Lazy-load below-the-fold media and
  initialize costly readers, demos and integrations only when needed.
- Avoid unnecessary client hydration, animation, scripts, fonts, and large new
  dependencies. Do not regress primary navigation or the usability of initial
  content while loading optional features.
- Every new performance-sensitive feature MUST establish reproducible budgets or
  comparison metrics in its plan (device/network conditions, build size,
  transferred bytes or relevant Core Web Vitals). Record a before-and-after
  comparison; explain and obtain approval for material regressions.
- Provide meaningful loading, empty, unavailable and failure states for features
  that can encounter them. A failure in a demo, media player, translator, or
  document reader MUST NOT prevent visitors from accessing the core portfolio.

**Rationale:** A static portfolio must be fast, resilient, and usable on constrained
devices and networks without imposing arbitrary unmeasured performance promises.

### VIII. Verification, Regression Prevention & Safe Releases (NON-NEGOTIABLE)

- Every implementation MUST demonstrate its acceptance criteria. For new behavior
  and defect fixes, define a reproducible test or regression scenario before
  implementation and confirm it fails on the previous behavior where practical.
  Add durable automated coverage for repeatable logic and critical flows when
  appropriate; document the reason when manual verification is used instead.
- Production changes MUST pass TypeScript validation, the GitHub Pages production
  build, and static-export verification. Relevant UI changes MUST be checked in
  a browser at desktop and narrow mobile widths, with keyboard, theme, and RTL
  checks when affected.
- Keep the export validator aligned with intentional route, link and asset
  changes. Do not weaken checks merely to get a passing build. Explicitly verify
  removed functionality is absent and retained functionality still works.
- PRs targeting the publishing branch MUST be validated before owner-approved
  merge. Automated PR validation MUST use read-only permissions and MUST NOT
  deploy, require Pages credentials, or expose secrets to forked contributions.
  Only approved publishing-branch changes and authorized manual workflows may
  deploy the verified static output.
- Never represent a local build, open PR, or pending deployment as a published
  release. Review GitHub Actions results and the affected live routes after
  deployment; if a release fails, report it and correct or revert through a
  reviewed change.

**Rationale:** Verifiable, independently reviewable changes protect a public
professional site from regressions and unintended releases.

## Technology & Delivery Constraints

- **Project:** Shailendra Kulbhaje's engineering portfolio, maintained at
  `Skulbhaje/portfolio`.
- **Runtime:** Node.js 22+ for local builds and CI; npm with the committed lockfile.
  Use the pinned Next.js App Router, React and TypeScript versions in
  `package.json`. Consult the installed Next.js documentation required by
  `AGENTS.md` before framework changes; do not upgrade without a justified plan.
- **Presentation:** custom CSS and shared design tokens in `src/styles/globals.css`;
  theme metadata in `src/lib/themes.ts`; existing local fonts and Lucide icons.
  Do not introduce a competing design system without owner approval.
- **Content:** preserve the approved Home, Work, About, Lab, Writing, Learning,
  Hire and Résumé routes, including generated articles and learning resource
  readers. Changes to navigation, public URLs or content scope MUST be specified
  and reviewed; update links and checks together.
- **Deployment:** static export to `out/` using `output: 'export'`,
  `trailingSlash: true`, and `NEXT_PUBLIC_BASE_PATH=/portfolio` for production.
  The canonical website is
  [skulbhaje.github.io/portfolio/](https://skulbhaje.github.io/portfolio/).
  GitHub Actions publishes the verified artifact to Pages from `main` or an
  authorized manual deployment. Docker is an optional export mechanism, not a
  requirement for serving the published site.
- **External integrations:** preserve the documented opt-in translation contract,
  self-hosted introduction media and PDF.js reader. New integrations MUST be
  justified in the plan and equivalent visitor journeys MUST remain usable when
  the integration is unavailable.

## Development Workflow & Quality Gates

1. **Specify:** Use `/speckit-specify` to capture the user value, prioritized
   independent stories, functional/non-functional requirements, exclusions,
   edge cases, acceptance scenarios and measurable success criteria.
   Use `/speckit-clarify` for consequential open questions.
2. **Plan:** Use `/speckit-plan` to record the actual project structure,
   alternatives, affected components/content, data contracts, compatibility,
   accessibility, security, performance implications and validation approach.
   Check Principles I–VIII before research and again after design.
3. **Break down:** Use `/speckit-tasks` to create traceable, small,
   independently verifiable tasks with exact paths and test/verification steps.
   Use `/speckit-analyze` to detect inconsistencies before implementation.
   Tests required by this constitution are not optional even if a generic task
   template describes tests as optional.
4. **Implement:** Work on a scoped branch; use `/speckit-implement` and keep
   tasks/status accurate. Follow `AGENTS.md` and `skills.md`, reuse existing
   patterns and make the smallest complete change. Review AI-generated code,
   copy and assets as rigorously as human-authored contributions.
5. **Verify:** For all application changes run the equivalent of the following
   release gates from the repository root, stopping on any failure:

   ```bash
   npm ci
   npm run check
   NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
   NEXT_PUBLIC_BASE_PATH=/portfolio node scripts/verify-export.mjs
   ```

   Check impacted user journeys, direct links and media at the deployed base
   path; for UI changes, cover desktop (e.g., 1440px) and narrow mobile (e.g.,
   390px or 320px), and intermediate layouts where needed. Test changed
   controls with keyboard and applicable preferences. Record actual results
   and any unverified criteria. Documentation-only updates require relevant
   document/format/link checks rather than an unnecessary application build.
6. **Review and publish:** Open a focused PR with a summary, spec reference,
   Constitution Check, actual verification results, material decisions and
   known limitations. Obtain owner review. Do not merge or publish automatically
   without authorization. Keep PR validation separate from deployment, as
   specified in the existing `001-pr-pages-validation` feature. After an
   authorized merge, confirm Pages workflow success and smoke-test the live
   affected routes.

## Governance

- This constitution is the highest project-specific governance document for
  specification, planning, implementation, review, and release. It supersedes
  conflicting project conventions or generic Spec Kit examples; `AGENTS.md`
  and `skills.md` supply supporting guidance. Applicable legal, security and
  platform constraints remain binding.
- Each implementation plan MUST identify how every relevant principle is met,
  with evidence or planned checks; mark non-applicable principles with a reason.
  Every PR MUST record compliance. A failed mandatory gate blocks release.
- Non-negotiable principles cannot be waived silently. For any proposed
  exception or material change, document the need, alternatives, risks,
  mitigation, scope, and validation in the plan; secure explicit owner approval.
  If the proposal conflicts with a non-negotiable rule, amend the constitution
  before proceeding. Temporary exceptions to other rules MUST have an owner,
  expiry or remediation task, and be recorded in the PR.
- The site owner, Shailendra Kulbhaje, approves constitutional amendments through
  a reviewed PR. Each amendment MUST include its rationale, impact on existing
  specifications, compliance implications, migration/remediation plan if needed,
  and updated version and amendment date. Recheck affected plans and tasks
  against the amended constitution.
- Use semantic versioning: **MAJOR** for incompatible governance changes or
  principle removals/redefinitions, **MINOR** for new or materially expanded
  principles/rules, and **PATCH** for clarifications that do not alter
  obligations. Preserve the original ratification date; update the last amended
  date for each approved revision.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29
