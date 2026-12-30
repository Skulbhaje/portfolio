# Coding standards

The [constitution](../.specify/memory/constitution.md) is authoritative.

## Implementation

- Use strict TypeScript and discriminated unions/typed component contracts.
  Avoid explicit `any`, unreviewed type assertions and compiler suppressions.
- Keep routes thin, data in the corresponding content module, reusable UI in
  components and common helpers in lib. Avoid duplicating static content or URLs.
- Prefer semantic HTML and existing CSS tokens. Preserve heading hierarchy,
  visible focus, accessible names, keyboard operation, reduced motion, contrast,
  supported language direction and existing themes. Verify narrow and desktop.
- Keep user-visible copy accurate, including project/proficiency claims. Keep
  optional services optional. Do not add an unnecessary package or generated file.
- Make each feature testable, with acceptance criteria and focused regression
  coverage. Review previous routes affected by shared components.

## Quality gates

`npm run lint` is a focused **project policy lint**, using the existing TypeScript
parser to check syntax, explicit unsafe types/suppressions, dynamic code execution,
unsafe HTML and unsupported runtime route/action conventions. It is **not a full
ESLint or formatting suite**. The existing static preference bootstrap is a
narrow documented exception to raw HTML because it is a fixed local script.
Review the corresponding unit fixtures when changing the policy.

`npm run typecheck` and the existing `npm run check` perform strict TypeScript
validation. `npm run test:unit` checks resource/theme helpers and policy examples.
`npm run test:integration` validates the production export and HTTP contracts.
`npm run test:e2e` exercises real browser journeys. The complete release gate is
`npm run validate`; see [harness guide](harness.md).

Use descriptive names, scoped commits and clear PR descriptions. Formatting-only
rewrites are not part of unrelated feature work. A broad ESLint migration can be
specified independently if the owner needs it.
