# Data Model: Portfolio Engineering Guide

The feature adds static explanatory content only. It adds no persisted state,
external data source, or runtime service.

## EngineeringGuideContent

One typed content definition supplies the page's:

- **Intro**: Page title, short summary, and technology summary.
- **Technology groups**: Technology name, responsibility, and existing-project
  context.
- **Repository map**: Directory or file path and its responsibility.
- **Practice sections**: SDD and Harness Engineering explanations, each with
  stages or principles that distinguish current repository practice from
  generic guidance.
- **Delivery stages**: Local checks, pull-request validation, owner-reviewed
  publishing, and post-deployment verification.
- **References**: Human-readable label and public HTTPS repository URL.

## Constraints

- Keep all content source-controlled and compile-time available.
- Use only facts supported by current repository files and scripts.
- Do not imply that a workflow step or release succeeded unless verified.
- Link references to the public repository on GitHub; do not expose private
  paths or personal data.
- Keep technical identifiers and paths clear in English and RTL layouts.
