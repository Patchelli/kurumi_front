# Testing and verification

## Commands

```bash
npm run dev
npm run build
npm run build:hml
npm run build:prd
npm run lint
npm run preview
npm test
```

`npm test` runs `npx playwright test --ui`. Playwright is configured for `http://localhost:5173`, Chromium, and does not start a dev server; run one separately when appropriate. There is no declared typecheck script.

## Current test status

The Playwright files and request mocks under `@tests` primarily target older user/category/test-site flows, selectors, cookie session behavior, and routes not found in the current route registry. Treat them as stale artifacts, not executable acceptance criteria for current functionality.

Do not rewrite or delete old tests incidentally. When a requested feature requires tests, first establish whether a relevant live pattern exists; scope tests to the requested behavior and avoid assuming the stale suite passes.

## Verification recipe

Run the smallest safe check relevant to changed files. For a documentation-only change, inspect file inventory, links, skill frontmatter, and `git status`. For code tasks later: validate relevant TypeScript/lint/build only when their known baseline and task scope make the signal useful; manually verify route, loading/error, validation, responsive breakpoint, and API feedback paths affected by the change.
