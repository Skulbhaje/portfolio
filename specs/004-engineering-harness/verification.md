# Verification and convergence

Date: 2026-12-30. Base: main at `5524c925038e87b1cd3212cf46fceb591796dc61`.

## Observed local results

Ran `HARNESS_CHROMIUM_EXECUTABLE=/tmp/chromium npm run validate` against
the current repository content with installed lock-matched dependencies and
an available compatible headless Chromium on Node 24. The full gate exited 0.

| Gate | Result |
|---|---|
| Policy lint | Passed, 37 source files; negative fixtures exercised |
| Strict TypeScript | Passed |
| Unit | 11/11 |
| Next production static export | Passed, production base path /portfolio |
| Integration | 4/4, including existing verifier (22 exported pages and local links/assets) |
| E2E | 3/3, including keyboard note navigation, 390/320px responsive and RTL checks, opt-in translation, PDF render/page change/download byte equality |
| Failure handling | CI browser bypass and unknown flag rejected; negative policy cases passed |
| Workflow policy | Parsed both YAML files; verified PR-only read permission, credential-free checkout, mandatory browser install/shared validation, main-only release, deployment permissions and dependency on build |
| Spec Kit | Feature artifacts and required tasks found by check-prerequisites.sh |

The final diff does not change app source/content or tracked public assets.
The existing constitution and prior feature specs are preserved. The only
added npm dependency is a pinned development-only Playwright Core.

## Limitations and owner review

- The environment's offline npm cache lacks the existing undici-types tarball;
  a clean offline `npm ci` could not finish. Tests used existing installed
  dependencies and the pinned Playwright package, not a new online clean install.
  The lock entry's version and package metadata were checked. GitHub CI must
  validate a clean installation with Node 22 and matching downloaded Chromium.
- Project-policy lint is scoped and is not full ESLint, a security scanner or
  accessibility certification. The test journeys are smoke coverage, not
  exhaustive coverage of every browser, user interaction or external service.
- Actual PR CI, branch protection, human approvals and production deployment
  require GitHub execution/owner review. Do not treat local results as deployment.
  Follow docs/harness.md to configure required checks and environment approval.
- Docker recipe uses explicitly partial local validation; full browser tests
  are required in GitHub Actions. Docker image build was not executed here.
