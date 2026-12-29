import type { Article } from "./articles";

export const microfrontendsArticle: Article = {
  slug: "microfrontends",
  title: "Microfrontends: boundaries before bundles",
  category: "Architecture",
  minutes: 10,
  summary:
    "An intermediate-level guide to choosing Microfrontend boundaries, composition strategies, and dependency-sharing policies without trading team autonomy for runtime coupling.",
  sections: [
    {
      title: "Start with the boundary, not the bundle",
      body:
        "A separately built bundle is a packaging fact, not proof of a useful Microfrontend. Start by asking which part of the product has a coherent reason to change, who can own it end to end, and how often that work currently coordinates with neighboring teams. A good boundary makes a meaningful change local. If a small feature still requires synchronized edits to several remotes, the architecture has moved files around without reducing coupling.",
      blocks: [
        {
          type: "paragraph",
          text:
            "Use change history and delivery friction as evidence. Look at which teams repeatedly touch the same screens, contracts, styles, and release pipelines. A proposed split is stronger when the capability has a clear user purpose, an owner who can make decisions, and a public seam that changes less often than its internals. A route or folder name can help express that boundary, but neither creates it.",
        },
        {
          type: "list",
          items: [
            "DO draw boundaries around capabilities with distinct ownership and meaningful change autonomy.",
            "DO examine cross-team changes and release dependencies before creating another deployable.",
            "DON'T split every page, widget, or technical layer just because it can be packaged separately.",
            "DON'T treat a repository, package, or remote entry as evidence that its team can ship independently.",
          ],
        },
      ],
    },
    {
      title: "Prove team and release autonomy",
      body:
        "Autonomy is an outcome to verify, not a promise implied by the word micro. A team is meaningfully independent when it can build, test, release, observe, and support its capability without negotiating every routine change with the shell team or every neighboring remote. Separate source repositories are optional; separate ownership and a low-coordination delivery path are not.",
      blocks: [
        {
          type: "paragraph",
          text:
            "Ask what happens after a remote changes its route, public interface, runtime requirement, or release location. If another team must update a central manifest and coordinate a same-day deployment for every change, the deployment boundary is still coupled. A shared shell can own cross-cutting navigation and the composition contract, but it should not become a queue for routine feature delivery.",
        },
        {
          type: "list",
          items: [
            "DO give each capability an accountable owner for its code, delivery pipeline, operational signals, and support.",
            "DO measure coordination removed as well as repositories or teams added.",
            "DON'T call a package independently deployable when consumers must rebuild and release in lockstep to use it.",
            "DON'T adopt the architecture to mirror an org chart that changes more often than the product boundaries.",
          ],
        },
      ],
    },
    {
      title: "Choose a composition point deliberately",
      body:
        "Composition decides when separately owned pieces become one user experience. Build-time composition can produce a familiar, optimized application artifact and can simplify dependency deduplication. The cost is that consumers usually need a rebuild to take an updated package, which can quietly restore coordinated releases. It may still be the right choice when teams want modular ownership but do not require independent production rollout.",
      blocks: [
        {
          type: "paragraph",
          text:
            "Runtime composition lets a shell or router select independently published pieces later in the delivery path. That can reduce release coordination, but it adds a live compatibility boundary: the shell, remote, shared runtime, and deployment metadata must agree while visitors are using them. Route-level composition limits how much has to load for a page; finer-grained composition can increase coordination points, requests, and failure surfaces. Server-side composition and browser composition also have different caching, rendering, and operational constraints.",
        },
        {
          type: "flow",
          label: "A composition decision starts with the required release property",
          steps: [
            {
              title: "Coordinate releases intentionally",
              description:
                "Consider build-time composition when a combined build is acceptable and independent rollout is not a requirement.",
            },
            {
              title: "Release a capability without rebuilding its neighbors",
              description:
                "Consider runtime composition only when the organization can own compatibility, remote availability, rollout, and fallback behavior.",
            },
            {
              title: "Validate the user journey",
              description:
                "Test the composed product, not just each independently green build.",
            },
          ],
        },
        {
          type: "paragraph",
          text:
            "Do not choose runtime federation solely because it is fashionable or because the team wants a visible architectural boundary. First state which release dependency it removes, then include the new runtime dependency in the cost model.",
        },
      ],
    },
    {
      title: "Treat shared dependencies as policy",
      body:
        "Sharing a library changes more than transfer size. A private copy increases downloaded code and can create duplicate framework runtimes; a shared copy creates version-selection and initialization rules that consumers must live with. The useful question is not “Can we share this?” but “Who owns the compatibility promise, which builds need it, and what happens when they cannot agree on a version?”",
      blocks: [
        {
          type: "paragraph",
          text:
            "Inventory what users actually download on a common route before optimizing. A library used by every remote may justify a managed shared policy; a dependency used by one capability may be simpler and safer to keep private. Record allowed versions, who can change the policy, how incompatible versions coexist, and how a rollback behaves. Measure both payload and the coordination cost of changing the shared contract.",
        },
        {
          type: "list",
          items: [
            "DO share deliberately when reuse materially benefits the loaded experience and a team owns compatibility.",
            "DO verify framework/runtime assumptions against the exact integration mechanism in use.",
            "DON'T mark every common package as a singleton or shared module without understanding its version and initialization constraints.",
            "DON'T optimize a theoretical duplicate before measuring route-level bytes and real user impact.",
          ],
        },
        {
          type: "paragraph",
          text:
            "For example, Webpack Module Federation represents builds as containers and resolves shared modules through a share scope with version rules. That is a concrete Webpack mechanism, not a universal Microfrontend contract. Its options need to be reviewed with the actual versions, loading order, and fallback behavior of the application.",
        },
      ],
    },
    {
      title: "Make contracts survive independent change",
      body:
        "A remote's useful public surface is the capability it offers, not its component tree or internal state store. Keep the seam small: route and navigation expectations, stable inputs and outputs, and the events or APIs needed to complete the user journey. The shell should coordinate composition; it should not become a shared mutable database that every remote edits.",
      blocks: [
        {
          type: "paragraph",
          text:
            "Version contracts for change, not just for initial integration. Prefer additive changes and tolerate old and new consumers during a defined migration window. Make ownership visible for each contract and agree how deprecations, authentication context, error states, and navigation are handled. When events are necessary, define their meaning, producer, consumers, and compatibility expectations; a global event bus with undocumented payloads simply replaces direct imports with invisible coupling.",
        },
        {
          type: "list",
          items: [
            "DO expose a capability-level contract and keep implementation details private.",
            "DO test a producer against representative consumer expectations before rollout.",
            "DON'T share domain stores or import another remote's private modules to avoid designing a contract.",
            "DON'T let the shell accumulate feature-specific business logic that belongs to a capability owner.",
          ],
        },
      ],
    },
    {
      title: "Design for partial failure and diagnosis",
      body:
        "A runtime-composed page can fail in pieces. A remote may be unavailable, load slowly, publish an incompatible entry, or fail after the shell has rendered. Decide which capabilities are essential to the current journey and what the user sees when one cannot load. A blank region with no context is not graceful degradation.",
      blocks: [
        {
          type: "paragraph",
          text:
            "Give failures an owner and a signal. Correlate shell and remote releases in logs or traces, identify which remote and version failed, and monitor the user-visible route rather than only each team's build. Set retry and fallback behavior based on the action: retrying a read-only panel may be reasonable, while silently retrying a payment submission can be unsafe. Keep rollback and remote-version selection operationally possible.",
        },
        {
          type: "list",
          items: [
            "DO run contract checks, remote-level tests, and composed smoke tests against realistic versions.",
            "DO verify loading, missing-remote, incompatible-version, and rollback paths.",
            "DON'T infer end-to-end health from green pipelines for isolated builds.",
            "DON'T hide a missing critical capability behind an empty placeholder that looks successful.",
          ],
        },
      ],
    },
    {
      title: "Do / don’t decision checklist",
      body:
        "Before turning a proposed boundary into another production bundle, make the ownership and operating model reviewable. The checklist below is a quick challenge to the architecture, not a substitute for validating it against real change patterns.",
      blocks: [
        {
          type: "list",
          items: [
            "DO name one team that owns the capability and its production behavior.",
            "DO state which changes become independent and which still require shell coordination.",
            "DO define public contracts, compatibility windows, dependency-sharing policy, and a rollback path.",
            "DO compare the integrated page's transfer cost and failure behavior with the current application.",
            "DON'T split by framework, department, or technical layer when the user capability still changes as one unit.",
            "DON'T expose every component as a remote or create cross-remote imports that bypass public contracts.",
            "DON'T use a shared singleton as a blanket fix for dependency duplication.",
            "DON'T count independent deployments as value if all changes still wait on a central integration release.",
          ],
        },
      ],
    },
    {
      title: "Illustrative worked boundary",
      body:
        "Consider a hypothetical online learning product with course discovery, enrollment, and learner progress. The example is illustrative and does not describe the portfolio owner's employment or client work. Suppose separate teams own course discovery and learning activity, and each capability has a meaningful release cadence. Those are stronger reasons for a boundary than the fact that the product has separate pages.",
      blocks: [
        {
          type: "flow",
          label: "One possible capability split and its shared seam",
          steps: [
            {
              title: "Course discovery",
              description:
                "Own search, catalog presentation, and course-detail navigation.",
            },
            {
              title: "Enrollment",
              description:
                "Own the enrollment decision and expose a stable outcome to the rest of the product.",
            },
            {
              title: "Learning activity",
              description:
                "Own the learner's progress experience without reaching into discovery's private state.",
            },
            {
              title: "Shell",
              description:
                "Own global navigation and composition; pass route-level context through an explicit contract.",
            },
          ],
        },
        {
          type: "paragraph",
          text:
            "Do not split a shared enrollment journey into tiny remotes for its form, validation, and confirmation merely because each has a different component. If one user action routinely changes all three together, that cut adds deployments without removing change coupling. Likewise, keep the course identifier and enrollment outcome in a stable contract; do not make learning activity read discovery's internal store.",
        },
      ],
    },
    {
      title: "When a modular frontend is better",
      body:
        "A well-structured single frontend is often the right destination, not a temporary failure to adopt Microfrontends. Keep one deployable application and create internal module boundaries when one team owns the experience, releases are intentionally coordinated, most changes cross the proposed seams, or the organization cannot yet operate independently delivered parts.",
      blocks: [
        {
          type: "paragraph",
          text:
            "The trade should be explicit. Microfrontends can buy team autonomy, incremental replacement, or release independence; they also charge for composition, duplicate or governed dependencies, compatibility, testing, and production ownership. If the expected benefit cannot be named and observed, start with modules inside one build. Revisit the boundary when team ownership or change patterns actually change, rather than paying the runtime cost in advance.",
        },
        {
          type: "links",
          items: [
            {
              label: "Martin Fowler — Micro Frontends",
              href: "https://martinfowler.com/articles/micro-frontends.html",
            },
            {
              label: "Webpack — Module Federation",
              href: "https://webpack.js.org/concepts/module-federation/",
            },
          ],
        },
      ],
    },
  ],
};