# Research: SDD Engineering Note

## Decision: Use the installed Spec Kit version

**Rationale:** The repository records Spec Kit 1.5.1, Copilot integration and Bash scripts in `.specify/init-options.json`. The v1.5.1 official README, installation, existing-project and quickstart guides confirm Python 3.11+, uv, pinned CLI install, existing-project init and agent-chat syntax. Cite these sources and explain that readers with an existing setup must not reinitialize it.

**Alternatives considered:** Generic version-agnostic instructions could drift; older `--ai` syntax is not appropriate for this installed version.

Sources:
- https://github.com/github/spec-kit/blob/v1.5.1/README.md
- https://github.com/github/spec-kit/blob/v1.5.1/docs/installation.md
- https://github.com/github/spec-kit/blob/v1.5.1/docs/how-to/existing-projects.md
- https://github.com/github/spec-kit/blob/v1.5.1/docs/quickstart.md

## Decision: Reuse ordered notes and static article route

**Rationale:** Home takes the first three items of the catalogue, Writing renders all, and the existing blog route uses generateStaticParams. First insertion exposes the note on both pages and generates its own route. The installed Next.js server/client guidance supports static rendering without hydration for this content.

**Alternatives considered:** A separate page or duplicated homepage card would create extra navigation or duplicate article facts.

## Decision: Typed rich content, semantic HTML

**Rationale:** The legacy article shape supports only one paragraph per section. Optional typed blocks let the new guide include genuine preformatted examples, ordered diagrams, lists and source links while keeping older articles valid. CSS uses theme variables, wrapping and directional isolation; commands stay LTR and untranslated.

**Alternatives considered:** Raw HTML/markdown parser would introduce escaping and dependency concerns; custom one-off SDD route duplicates layout. Images of commands are inaccessible and difficult to copy.

## Decision: Verify the published contract

**Rationale:** Existing validator checks local route URLs and assets. Extend its required routes and first-listing/anchor/content checks; browser checks cover desktop/mobile, keyboard, dark and RTL. Keep deployment workflows untouched.
