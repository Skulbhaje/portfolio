# Research

- The current repository already contains the constitution, Spec Kit skills,
  feature specs and a deep static-export verifier. Reuse, do not duplicate.
- Existing Pages workflow only checks TypeScript and static build; no PR
  validation. A separate pull_request workflow can use read-only token and
  share local validation with publishing workflow. Branch/environment policy
  is owner configuration, not guaranteed by YAML.
- Existing Node test runner and compiler support a narrowly scoped lint and
  tests without introducing a second stack or imposing a formatting migration.
- Playwright Core is already used in prior browser verification. Exact version
  1.66.1 has no transitive dependencies in its verified npm lock record; install
  its matching Chromium in CI, allow a local explicit executable override.
- Test built output rather than the development server, with loopback-only
  server, independent browser contexts, deterministic tests and no requests
  to optional external translation services.
