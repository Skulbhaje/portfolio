# Data Model: Article Content

All data is static, typed and rendered without runtime persistence.

## Article

- `slug`: unique stable URL segment; SDD article is `spec-driven-development`.
- `title`, `category`, `summary`: required nonempty text.
- `minutes`: positive reading estimate, based on approximate word count.
- `sections`: ordered nonempty list of ArticleSection objects; heading titles must be unique within each note.

## ArticleSection

- `title`: section heading, with existing deterministic anchor derived by index.
- `body`: introductory text; preserves compatibility with existing short notes.
- `blocks`: optional list of ArticleBlock objects.

## ArticleBlock discriminated union

- `paragraph`: plain text.
- `code`: label and plain text code; render using pre/code, LTR and notranslate.
- `list`: nonempty text items, optionally ordered.
- `flow`: descriptive accessible label and ordered steps, each with title and description.
- `links`: nonempty labelled HTTPS reference links to trusted documentation or public repository artifacts.

Render text as escaped React content, not raw HTML. No user input, dynamic execution or state transitions. Existing entries without blocks must render as before.
