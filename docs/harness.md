# Harness Engineering workflow

The harness is the repeatable environment around human and AI-assisted
development: project rules, structured requirements, tools, regression tests,
feedback and human release control. It does not replace the product owner or
Spec Kit. The constitution remains the governing contract.

```mermaid
flowchart TD
    A[Constitution and agent instructions] --> B[Specify and clarify]
    B --> C[Plan and tasks]
    C --> D[Analyze and implement]
    D --> E[Full validation]
    E --> F{Checks pass?}
    F -- No --> G[Inspect diagnostic and fix within scope]
    G --> E
    F -- Yes --> H[Converge and review diff]
    H --> I[PR CI: read-only]
    I --> J[Owner review / merge]
    J --> K[Main validation and Pages environment]
    K --> L[Publish tested artifact and smoke-test]
```

## Setup and commands

Use Node 22+ and npm. Spec Kit 1.5.1 is already initialized; open the repository
with your registered coding agent, not a fresh init.

```bash
npm ci
npm run browser:install
npm run validate
```

`npm run browser:install -- --with-deps` installs Chromium and Linux system
dependencies when needed (CI uses this variant). The browser is the Playwright
Core version pinned in package-lock.json. For constrained local environments,
an existing compatible Chromium executable may be specified with
`HARNESS_CHROMIUM_EXECUTABLE=/absolute/path/to/chromium`; CI uses the installed
matching browser. Missing browser is a failure, not a skipped test.

| Command | What it does |
|---|---|
| `npm run lint` | Focused TypeScript AST project policy/syntax check |
| `npm run typecheck` | Strict TypeScript; existing check alias preserved |
| `npm run test:unit` | Native Node unit tests |
| `npm run build` | Prepare PDF.js and build static site |
| `npm run test:integration` | Verify export, serve and test static route/asset contract |
| `npm run test:e2e` | Browser smoke tests on existing export |
| `npm run validate` | Complete, fail-fast bundle of all gates |

Validation defaults to NEXT_PUBLIC_BASE_PATH=/portfolio. To build/test root
explicitly run `NEXT_PUBLIC_BASE_PATH="" npm run validate` (Bash). Individual
integration/e2e commands default to /portfolio; use the same base used for
the build. `npm run validate -- --no-browser` is an explicit local/Docker-only
quick path, rejected in GitHub Actions/CI; do not use it as release evidence.
The Docker export remains a separate way to produce files, not a deployment.

## Working on a feature

1. Read AGENTS.md, the constitution and these docs. Run `/speckit-specify`,
   clarify unclear questions, `/speckit-plan`, `/speckit-tasks` and
   `/speckit-analyze`. Use existing feature artifacts where relevant.
2. Add a reproducible regression test before implementation where practical.
   Use `/speckit-implement` against the reviewed tasks.
3. Run the full validation command. On failure, inspect the actual output,
   correct only within the approved scope and rerun the specific gate.
   Limit autonomous corrections to two attempts for the same failure; report
   persistent issues and ask before changing scope. Do not skip or weaken a gate.
4. Rerun the full suite, then `/speckit-converge`. Review the diff and the
   spec/plan/tasks; check only genuinely completed tasks.
5. Open a PR with scope/spec links, tests and evidence, known limitations and
   material decisions. Review CI results. Human owner approves merge and release.

## Owner-managed GitHub controls (one-time)

The repository workflow makes CI run for PRs to main and keeps publication
separate, but YAML alone does not prohibit a repository owner from merging
without checks or require environment approval. In GitHub Settings:

- Rules / Rulesets (or Branches): protect main; require pull request review
  and the validation job status check (shown as `validate` under Portfolio
  validation) after it first appears.
  Restrict direct pushes and keep required checks up to date as appropriate.
- Environments: configure the existing `github-pages` environment for main
  and required reviewer/approval if supported by your repository plan and settings.
  Do not grant PR workflows deployment permissions.
- Pages: keep GitHub Actions as publishing source.

If a control is unavailable, retain owner review and manual approval in your
process; do not claim it is enforced. The agent must not modify these settings
or merge/deploy without approval. When the main Pages workflow finishes,
verify the site and affected pages at its deployed URL.

## PR Checklist

- Scope matches spec; architecture and security decisions comply with constitution.
- Validation outcomes recorded (not just promised); no generated files or secrets.
- UI changes checked on desktop/mobile, keyboard, relevant theme/RTL/motion.
- PR CI green; remaining limitations explicit; owner review before merge.
