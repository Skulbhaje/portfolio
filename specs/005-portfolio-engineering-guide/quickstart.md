# Quickstart: Portfolio Engineering Guide

## Validate static export

From the repository root with Node.js 22+ and npm installed:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run validate
```

Expected results:

- Policy lint, strict TypeScript, unit tests, production export,
  integration/export verification, and Chromium browser tests pass.
- The export contains `out/engineering/index.html`.
- Guide content and internal links are verified under `/portfolio`.
- The browser can reach the new page from the Lab page and use its links by
  keyboard at desktop and narrow mobile widths without horizontal overflow.

To confirm local root-path behavior separately:

```bash
NEXT_PUBLIC_BASE_PATH="" npm run build
NEXT_PUBLIC_BASE_PATH="" npm run test:integration
```

The production workflow deploys only after the configured Pages workflow's
validation succeeds; a local build is not evidence that the site was published.
