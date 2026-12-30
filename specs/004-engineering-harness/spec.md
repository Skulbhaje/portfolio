# Feature Specification: Engineering Harness for Portfolio

**Feature Branch**: `004-engineering-harness`
**Created**: 2026-12-30
**Status**: Implemented; owner review and online CI pending
**Input**: Add the previously recommended harness engineering setup to the existing portfolio.

## User Scenarios & Testing

### User Story 1 — Give contributors and coding agents explicit guidance (P1)

As the owner, I want the engineering rules, architecture, coding standards,
security guidance and Spec Kit workflow documented in the repository so every
human and coding agent understands the boundaries before changing the website.

**Independent Test**: Read the agent guide and follow its links to project
constitution, design constraints, standards, security, and validation commands.

**Acceptance Scenarios**:
1. Given a contributor opens the repository, when reading its agent guide or README,
   then they can locate the constitution, feature artifacts, code ownership,
   validation commands and PR process.
2. Given an agent encounters a failed check, when repairing it, then the guidance
   limits retries, forbids weakening checks, and requires escalation for unresolved
   failures and material decisions.

### User Story 2 — Validate locally and automatically (P1)

As a developer, I want a repeatable fail-fast validation command and meaningful
unit, integration and end-to-end tests so I can catch real regressions before merge.

**Independent Test**: Run the local validation suite against the built site and
inspect test outcomes; introduce an invalid static link or forbidden source pattern
in a test fixture and confirm the corresponding check detects it.

**Acceptance Scenarios**:
1. Given the project is installed, when running the validation entry point, then
   policy lint, type checking, unit tests, production export, integration checks,
   and browser smoke tests run with clear results and nonzero exit on failure.
2. Given the website is exported beneath its production subpath, when running
   integration and browser checks, then key navigation, notes and learning
   resource views remain functional, including mobile and keyboard behavior.
3. Given a failing check, when validation ends, then later release steps cannot
   run and the diagnostic identifies the failure.

### User Story 3 — Separate pull request checks from deployment (P1)

As the owner, I want pull requests targeting the publishing branch to receive
automated checks without deployment credentials so I can review evidence before
merging. This also delivers the validation intent of
[feature 001](../001-pr-pages-validation/spec.md).

**Independent Test**: Inspect the workflow triggers, permissions and shared
validation command, and verify a PR run in GitHub reports a pass/failure without a
deployment job. After owner authorization, verify a main/manual Pages run.

**Acceptance Scenarios**:
1. Given a PR to main, including a fork PR, when CI runs, then it uses
   read-only permissions, does not publish and exposes its result on the PR.
2. Given a push to main or authorized manual release of main, when the publishing
   workflow runs, then it validates the artifact before uploading/deploying.
3. Given validation fails, then publishing is not attempted. Owner instructions
   explain how to require PR checks and environment approval in repository settings.

## Edge Cases

- A browser or required dependency is not installed: fail with instructions, never
  silently skip the gate.
- A contributed change tries to disable a gate or add incompatible runtime code:
  review and lint catch the bounded policy cases.
- A local build uses the root rather than /portfolio: production validation uses
  /portfolio, and the static verifier remains compatible with root exports.
- GitHub repository protection settings are not source-controlled and may depend
  on plan/access; document the owner's action rather than pretending enforcement.

## Requirements

- **FR-001**: Preserve existing Spec Kit constitution/templates and website UI; add
  concise linked agent, architecture, coding and security guidance.
- **FR-002**: Provide one reproducible local validation entry point that fails fast,
  and individual lint, typecheck, unit, integration and E2E commands.
- **FR-003**: Add automatic, meaningful tests covering content/resource helpers,
  exported pages/local assets, and core browser journeys.
- **FR-004**: CI MUST validate PRs to main using read-only permissions and no
  Pages deployment steps, with no publishing credentials.
- **FR-005**: Publishing MUST remain main/authorized manual only, depend on passing
  shared validation, and deploy only its tested static artifact.
- **FR-006**: Document bounded self-correction, approval/review expectations,
  test evidence, CI configuration and human release controls.
- **FR-007**: No application runtime dependency, new backend, visual redesign,
  or secret collection. Any dev-only dependency must be pinned and locked.

## Success Criteria

- **SC-001**: A contributor can find all guidance and both local and CI commands
  through AGENTS.md and README.md.
- **SC-002**: Every validation phase produces a clear exit result; positive and
  negative unit fixtures, static integration and real browser journeys pass.
- **SC-003**: PR CI has zero deployment jobs and only read permission; main's
  deployment job depends on successful validation. No direct merge by the agent.
- **SC-004**: The existing 22 verified pages, content, and static production path
  are preserved; no application/visual source changes.

## Assumptions & scope

This is developer tooling, not a new website page. A focused TypeScript AST policy
lint is sufficient for the static-site guardrails; a broader formatting/lint
migration is deliberately separate. Existing TypeScript and Node-native testing
are reused. Browser testing uses a dev-only tool. Repository owner configures
required checks, branch protection and environment approvals where available.
