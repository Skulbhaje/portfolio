# UI Contract: Engineering Note

- Home `/portfolio/`: the first Engineering Notes card links to `/portfolio/blog/spec-driven-development/`; still show up to three featured cards.
- Writing `/portfolio/writing/`: the first article row links to the same route; all four preceding articles remain listed.
- Detail `/portfolio/blog/spec-driven-development/`: exact title, category, summary, estimated reading time, section contents and return link; at least eleven tutorial stages and semantic, labelled code blocks/diagram.
- Each contents link `#section-N` resolves to an existing unique heading section.
- Commands are copyable selection text in LTR, not executable. Long commands wrap or scroll within their own block without page overflow.
- Legacy `/blog/<slug>/` routes follow the existing presentation; no new JavaScript or third-party assets.
