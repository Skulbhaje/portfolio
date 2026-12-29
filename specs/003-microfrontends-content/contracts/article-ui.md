# UI Contract: Microfrontends Article

- The existing route `/portfolio/blog/microfrontends/` continues to render the article statically; local root preview uses `/blog/microfrontends/`.
- The existing title, Architecture category, article shell, author/draft disclosure, section contents navigation, section anchors, and return-to-Writing links remain available.
- The article is written for intermediate frontend developers with prior Microfrontend experience; it moves quickly into tradeoffs rather than a beginner definition.
- The content addresses boundary/ownership quality, composition and bundle strategy, shared dependencies and version compatibility, stable contracts, independent releases and partial failure, and when a modular frontend is preferable.
- Home keeps the SDD article first and Microfrontends second; the current other featured entries remain. Writing continues to link all article entries.
- Article sections use the shared semantic content renderer. Contents links target actual section IDs, lists remain semantic, and code (if any) remains labelled and left-to-right.
- No new runtime service, external asset, or client-side interaction is required to read the article.
- At desktop and narrow mobile widths, content and any list/flow blocks remain readable without page-level horizontal overflow; RTL presentation remains usable.
