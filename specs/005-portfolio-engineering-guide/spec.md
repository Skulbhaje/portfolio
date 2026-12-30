# Feature Specification: Portfolio Engineering Guide

**Feature Branch**: `005-portfolio-engineering-guide`
**Created**: 2026-12-30
**Status**: Implemented; local validation passed
**Input**: Add a page explaining this portfolio repository's technologies, project structure, AI practices such as SDD and Harness Engineering, development workflow, and deployment.

## User Scenarios & Testing

### User Story 1 - Understand how the portfolio is engineered (Priority: P1)

As a hiring manager, developer, or curious visitor, I want one clear page that
explains how this portfolio is built and maintained so I can understand the
technology choices and engineering practices behind the site.

**Why this priority**: The page's value comes from connecting the actual
repository structure, tools, working practices, and delivery lifecycle in one
visitor-facing explanation.

**Independent Test**: Open the project guide from the Lab page, find the stack,
repository map, SDD and Harness Engineering explanations, validation workflow,
and deployment description, and confirm the claims match the repository.

**Acceptance Scenarios**:

1. **Given** a visitor is on the portfolio, **when** they open the project guide,
   **then** they can identify the technologies and the responsibility of each
   major project area.
2. **Given** a visitor wants to understand AI-assisted development, **when**
   they read the guide, **then** they can follow how requirements, plans, tasks,
   implementation, validation, review, and release fit together, including the
   roles of SDD and Harness Engineering.
3. **Given** a visitor wants to understand delivery, **when** they read the
   workflow section, **then** they can distinguish local validation, read-only
   pull-request checks, and owner-approved GitHub Pages deployment.
4. **Given** a visitor opens the page at desktop or narrow mobile width and
   uses keyboard navigation, **when** they inspect its sections, **then** the
   content remains readable and all links are reachable without relying on
   hover.

### Edge Cases

- The guide must not claim a deployment occurred merely because local checks
  passed.
- Repository practices or commands can change; the guide must describe the
  current project documents and scripts rather than imply automatic guarantees
  that are not configured.
- The guide must remain usable with the site's existing theme, language
  direction, `/portfolio` deployment base path, and static export.

## Requirements

### Functional Requirements

- **FR-001**: The portfolio MUST provide a page discoverable from the Lab page,
  describing the current project technology stack and the role of each major
  technology; the guide MUST NOT be added to the global header navigation.
- **FR-002**: The page MUST map the major repository areas to their
  responsibilities.
- **FR-003**: The page MUST explain SDD and Harness Engineering in the context
  of this repository, including how requirements, plans, tasks, implementation,
  checks, review, and release relate.
- **FR-004**: The page MUST describe the local validation, pull-request, and
  GitHub Pages deployment flow accurately and distinguish checks from release.
- **FR-005**: Public claims about project structure, practices, and deployment
  MUST be supported by existing repository files and MUST NOT imply unverified
  automation or successful publication.
- **FR-006**: The page MUST work as a statically generated route at both the
  development root and the configured `/portfolio` deployment base path.
- **FR-007**: The page MUST use semantic, keyboard-accessible content and remain
  readable on narrow mobile and desktop layouts, with existing themes and RTL
  direction.

## Key Entities

- **Engineering guide**: A visitor-facing explanation of the portfolio's stack,
  repository responsibilities, development practices, workflow, and delivery.
- **Repository reference**: An existing source file, script, workflow, or
  engineering document that substantiates a statement in the guide.

## Success Criteria

### Measurable Outcomes

- **SC-001**: A visitor can locate and reach the guide from the Lab page in one
  interaction, and the guide is absent from global header navigation.
- **SC-002**: The guide visibly covers all five requested topics: technologies,
  project structure, SDD, Harness Engineering, and workflow/deployment.
- **SC-003**: Every repository-specific practice and delivery statement in the
  guide can be traced to an existing project file or command.
- **SC-004**: The page is present in the production static export and all local
  internal links resolve under both root and `/portfolio` base-path validation.
- **SC-005**: At desktop and narrow mobile widths, the page has no unintended
  horizontal overflow; its navigation and links remain keyboard-operable.

## Assumptions

- The page is intended for portfolio visitors, hiring managers, and developers,
  not as a replacement for the detailed contributor documentation.
- A new `/engineering/` route linked from the Lab page is an appropriate
  discoverability path; the global header remains unchanged.
- Existing repository docs are the source of truth; the page summarizes them
  and links to the relevant public project artifacts where helpful.
- No new runtime service, external integration, dependency, or backend is
  needed.
