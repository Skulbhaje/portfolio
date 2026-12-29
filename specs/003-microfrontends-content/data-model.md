# Data Model: Microfrontends Engineering Article

The feature adds static content only. It adds no persistent state or runtime data service.

## Article

Reuse the existing `Article` type in `src/content/articles.ts`.

- `slug`: stable existing route segment `microfrontends`.
- `title`: preserve `Microfrontends: boundaries before bundles`.
- `category`: preserve `Architecture`.
- `minutes`: update to a realistic estimate from the final copy.
- `summary`: concise statement of the intermediate-level value and focus.
- `sections`: ordered article sections with unique titles and existing `ArticleSection` shape.

## ArticleSection

Reuse the existing type:

- `title`: focused section heading, included in the existing article contents navigation.
- `body`: short section lead-in rendered as prose.
- `blocks`: optional existing `ArticleBlock` items for substantive paragraphs, comparison/checklist lists, an illustrative flow, or labelled references.

## ArticleBlock

No type changes are planned. Use only supported variants:

- `paragraph`: nuance or elaboration.
- `list`: actionable do/don'ts or decision criteria.
- `flow`: an accessible, labelled composition or ownership illustration expressed in text.
- `links`: named public references.
- `code`: only if a short, clearly labelled tool-specific example is necessary; no bundler setup tutorial is in scope.

## Content invariants

- The article remains one catalogue entry and keeps its existing slug/title.
- It is registered directly after `sddArticle`; existing article entries remain in the catalogue.
- The Home featured selection remains the first three catalogue entries; the Writing page keeps the complete catalogue.
- All prose and examples are original, and hypothetical scenarios are clearly labelled.
- A reference link must be public, relevant, and accurately described.
