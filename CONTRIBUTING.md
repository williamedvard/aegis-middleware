# Contributing to Aegis Middleware

Thanks for helping build Aegis Middleware. This project is focused on
Soroban-native security modules, so contributions should stay small, auditable,
and test-heavy.

## Setup

1. Install the Rust toolchain required by Soroban development.
2. Install Node.js 22+ and run `npm install` from the repository root.
3. Start the local scaffold with `npm run dev`.
4. Keep the app and contract changes in sync when you modify contract behavior
   or generated clients.

## Coding Expectations

- Prefer narrow, composable Rust modules over broad helper functions.
- Keep security-sensitive logic explicit and easy to review.
- Name roles, permissions, and limits clearly.
- Update documentation when the behavior of a module changes.

## Testing Expectations

- Add or update unit tests for every contract behavior change.
- Add fuzz coverage for lock handling, authorization boundaries, and
  state-transition edge cases when appropriate.
- Include failure-path tests, not just success cases.
- Run the relevant checks before opening a pull request.

## Scoped Issue Categories

Use these categories when filing or picking up work:

- `security/core` for re-entrancy guards, access control, and middleware
  primitives.
- `security/rate-limits` for throttling, quotas, and cooldown logic.
- `testing/unit` for deterministic contract tests and regression coverage.
- `testing/fuzz` for property-based and adversarial input coverage.
- `docs/devex` for implementation notes, examples, and contributor-facing docs.
- `maintenance` for dependency updates, cleanup, and scaffold hygiene.

## Pull Request Guidance

- Link the issue or Wave item the change addresses.
- Describe the security impact and testing performed.
- Keep pull requests focused on one feature or fix.
- Do not merge changes without enough coverage to explain the behavior.
