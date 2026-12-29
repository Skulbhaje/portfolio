# Research: Intermediate Microfrontends Article

## Audience and depth

**Decision**: Write for an intermediate frontend engineer who has already worked with Microfrontend architecture. Do not spend the opening defining frontend applications, microservices, or the term Microfrontend. Explain the decision criteria, coupling, and operating costs behind the architecture.

**Rationale**: The owner explicitly specified this audience. A beginner overview would repeat familiar material and fail to deliver the requested value.

**Alternatives considered**: A broad introduction was rejected because it mismatches the reader. A tool-specific configuration guide was rejected because it would make the article less useful across implementations.

## Boundary quality

**Decision**: Make business capability ownership, independent change, and coordination cost the primary boundary tests. Treat bundle, package, route, or repository boundaries as consequences of the architecture, not as evidence that the split is good.

**Rationale**: Martin Fowler's [Micro Frontends](https://martinfowler.com/articles/micro-frontends.html) frames the architecture around independently deliverable frontend applications composed into a coherent whole. It describes team autonomy and independent deployment as benefits while discussing payload, environment, and operational costs.

**Alternatives considered**: Dividing by technical layers or by arbitrary UI component was rejected because it can preserve cross-team coordination while multiplying deployment units.

## Composition and release model

**Decision**: Compare build-time composition with runtime composition without prescribing one universal mechanism. Explain that build-time integration may simplify a single output and dependency deduplication but can reintroduce coordinated rebuild/release; runtime composition may improve independent release but moves compatibility, loading, and partial-failure concerns into production.

**Rationale**: Fowler discusses server-side, build-time, iframe, JavaScript, and Web Component integration, with distinct tradeoffs. The article should help readers choose based on required autonomy and operational readiness.

**Alternatives considered**: Saying that every Microfrontend must use runtime federation was rejected; multiple composition strategies can fit the architectural intent, and a single team or coordinated release may not justify the added runtime system.

## Shared dependencies and bundle policy

**Decision**: Explain the balance between duplicated payload and coupling introduced by shared runtime dependencies. Recommend sharing only dependencies with deliberate ownership and compatibility policy. If mentioning Webpack Module Federation, describe it as a specific implementation: its documentation models builds as containers and shared modules through versioned share scopes; it does not make all libraries safe to share automatically.

**Rationale**: The [Webpack Module Federation documentation](https://webpack.js.org/concepts/module-federation/) describes local and remote modules, share scopes, version selection, and unique build names. These are useful concrete examples, but they are not universal Microfrontend requirements.

**Alternatives considered**: A blanket “share all common packages” rule was rejected because version constraints and runtime initialization can couple otherwise independent builds. A blanket “duplicate everything” rule was rejected because it can impose avoidable payload cost.

## Existing implementation patterns

**Decision**: Keep the long article in its own typed source module, register it in the existing ordered catalogue, and use only already-supported article block variants.

**Rationale**: `src/content/sdd-article.ts` is established prior art for a long-form article using `Article`; `src/components/article-content.tsx` already renders paragraphs, code, lists, flows, and links. The route and Home/Writing views consume the shared catalogue.

**Alternatives considered**: Inline all long-form copy in `articles.ts` was rejected because the SDD article is already separated for readability. A new renderer, content dependency, external image, or API was rejected as unnecessary.

## Research status

No unresolved technical or product questions remain for planning. Sources were consulted for factual grounding; article copy must be original, paraphrased, and clear about which statements are general architecture advice versus Webpack-specific behavior.
