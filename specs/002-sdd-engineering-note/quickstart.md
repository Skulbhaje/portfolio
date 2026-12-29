# Quickstart: SDD Engineering Note Validation

## Build and export

Use Node 22+ and the committed lockfile:

```bash
npm ci
npm run check
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
NEXT_PUBLIC_BASE_PATH=/portfolio node scripts/verify-export.mjs
```

Serve the export with a static server mounted at /portfolio (or build at root for
a root preview). Navigate to /portfolio/, /portfolio/writing/, and
/portfolio/blog/spec-driven-development/. Confirm the note is first in both
listings, anchors resolve and the title and all stages match FR-001–FR-009.

## Browser scenarios

1. Check Home and Writing, activate first note, back link, verify all previous notes.
2. Test the detail at 320, 390, 768 and 1440 pixels. Check document width,
   diagram and code readability and long text.
3. Navigate contents using keyboard, verify focus and destination. Check dark theme
   and RTL direction while preserving LTR commands.
4. Check a previous article (microfrontends) retains title, prose and back link.
5. Check official references and public repo links; PR links target completed
   feature artifacts after merge. Verify no new runtime integration is required.

Report actual results in the PR and do not claim deployment before successful
owner-approved merge and Pages publication.
