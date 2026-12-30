# Quickstart

```bash
npm ci
npm run browser:install
npm run validate
```

The complete validation checks source policy, TypeScript, unit tests, production
static export, static integration and browser journeys. Use
`npm run validate -- --no-browser` only for faster local/Docker checks; it cannot
substitute for browser CI. CI installs the matching browser and runs the full suite.
Read [docs/harness.md](../../docs/harness.md) for failure triage, branch rules,
owner approval and live verification.
