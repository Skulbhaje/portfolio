import { sddArticle } from "./sdd-article";
import { microfrontendsArticle } from "./microfrontends-article";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; label: string; text: string }
  | { type: "list"; items: readonly string[]; ordered?: boolean }
  | { type: "flow"; label: string; steps: readonly { title: string; description: string }[] }
  | { type: "links"; items: readonly { label: string; href: string }[] };

export type ArticleSection = {
  title: string;
  body: string;
  blocks?: readonly ArticleBlock[];
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  minutes: number;
  summary: string;
  sections: readonly ArticleSection[];
};

// Original short engineering notes written for this portfolio; not a claim of prior publication.
export const articles: readonly Article[] = [
 sddArticle,
 microfrontendsArticle,
 {slug:'design-tokens',title:'Design tokens beyond light and dark',category:'Design systems',minutes:4,summary:'How semantic tokens keep components maintainable when themes and accessibility needs multiply.',sections:[{title:'Separate roles from colors',body:'Components should refer to semantic roles such as surface, text, primary and border instead of literal values. That means a single component can work across several palettes.'},{title:'Theme once, render everywhere',body:'Apply theme values at the document root with CSS custom properties. Persist a user override while respecting system preferences.'},{title:'Test the combinations',body:'Validate contrast, focus indicators, form states and chart meaning. A pretty palette is not a complete theme until the interface remains usable.'}]},
 {slug:'api-contracts',title:'Reliable UI starts with reliable API contracts',category:'Engineering',minutes:4,summary:'Handle loading, error, empty and success states as part of the design, not an afterthought.',sections:[{title:'Model explicit states',body:'Make loading, error and success states visible in the component model. Keep transport failures separate from validation errors that a user can fix.'},{title:'Validate the boundary',body:'Typed contracts help catch mismatches during development. Runtime validation is still valuable at the point where an untrusted server response enters the application.'},{title:'Plan for change',body:'Add new fields compatibly and deprecate existing fields gradually. Contract tests and focused integration tests help teams change independently.'}]},
 {slug:'testing-journeys',title:'Testing the journey, not just the component',category:'Quality',minutes:5,summary:'Combine fast unit checks with meaningful browser tests for important enterprise flows.',sections:[{title:'Keep unit tests focused',body:'Test calculations, state transitions and reusable UI behaviors at the smallest reliable boundary. Avoid testing implementation details.'},{title:'Protect high-value journeys',body:'Use browser tests for workflows involving navigation, forms, session handling and API integrations. Mock unstable third-party services where appropriate.'},{title:'Make failures actionable',body:'Keep tests deterministic and capture diagnostics when they fail. A smaller, reliable suite is more useful than a large flaky one.'}]}
];
