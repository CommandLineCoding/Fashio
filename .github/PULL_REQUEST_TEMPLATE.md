## Issue

<!-- Link the issue this PR addresses. Use "Closes #N" for each issue that is fully done, or "Refs #N" for partial work. -->

Closes #

## Summary

<!-- What changed and why? Keep it focused on one issue or one cohesive change. -->

-

## How to verify

<!-- Steps a reviewer can follow to check the change manually. -->

1.
2.

## Screenshots

<!-- UI changes: add before/after screenshots, including a narrow mobile width. Delete this section if not applicable. -->

## Checklist

- [ ] The branch is named `<type>/<short-description>` and the commits follow Conventional Commits
- [ ] The branch is rebased on the latest `upstream/main`
- [ ] **Tests:** added or updated tests for new behaviour (backend: `uv run pytest`), or explained below why none are needed
- [ ] **Linting:** backend `uv run ruff check .` and `uv run ruff format --check .` pass; frontend `npm run lint` and `npm run format:check` pass
- [ ] **Build:** `npm run build` passes for frontend changes
- [ ] **Docs:** updated `ARCHITECTURE.md`, `CONTRIBUTING.md` or other docs if structure, APIs or workflow changed
- [ ] No secrets, `.env` files or credentials are committed
- [ ] UI changes work from 320px to desktop widths with no horizontal scrolling

## Notes for reviewers

<!-- Trade-offs, follow-ups, anything that is intentionally left out. -->
