# Implementation Plan: Engineering Harness

**Branch**: `004-engineering-harness` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Enhance the existing Spec Kit project with linked agent instructions and
architecture/coding/security docs, a shared fail-fast Bash validation entry point,
Node-native tests, a small TypeScript-AST policy lint, and dev-only Playwright
Chromium smoke tests. Separate read-only PR CI from existing Pages deployment;
both use the same validation command. Preserve all website source and data.

## Technical Context

- Node 22+, TypeScript 5.9.3 (existing); current Next 16 static export.
- Node test runner; use existing TypeScript syntax parser for focused project
  policy lint. No formatting churn or blanket arbitrary-source heuristics.
- Add exact `playwright-core` 1.66.1 as a dev dependency, using the verified
  package/lock record from previous portfolio browser tests; install matching
  Chromium in GitHub Actions. No application bundle changes.
- Production base path /portfolio; loopback-only ephemeral HTTP server for tests
  serves only the exported directory with MIME types and safe paths.
- Workflow PR checks on open/update/reopen against main; contents:read,
  persist-credentials:false, no account/secrets/Pages permissions. Main/manual
  workflow validates then uploads; deployment in github-pages environment.
- Preserve Docker static export with shared non-browser validation option;
  browser gate remains mandatory for CI. No forced repo settings or merge.

## Constitution Check

I SDD: spec, plan, tasks, verification; II static-first: only tooling;
III modular: reusable scripts/tests/typed contracts; IV UX: no UI changes;
V accessibility: keyboard/small screen/RTL tests (not WCAG certification);
VI privacy/security: no runtime script additions, read-only PR token, no secrets;
VII performance: dev-only dependency; VIII verification: same mandatory gates
on PR and authorized publish; owner approvals, no bypass. Pass before/after design.

## Project Structure

- AGENTS.md (append project guide, preserve generated Next sections)
- README.md; docs/architecture.md, docs/coding-standards.md,
  docs/security-guidelines.md, docs/harness.md
- scripts/validate.sh; scripts/lint.mjs; scripts/lib/source-policy.mjs
- tests/unit/, tests/integration/, tests/e2e/, tests/support/
- package.json, package-lock.json, .gitignore
- .github/workflows/ci.yml, .github/workflows/pages.yml, Dockerfile

## Complexity Tracking

One new testing-only dependency is justified by testing real browser behavior.
Use the exact version already exercised locally. Node-native tests avoid separate
unit/integration runner dependencies. No architecture change to the app.
