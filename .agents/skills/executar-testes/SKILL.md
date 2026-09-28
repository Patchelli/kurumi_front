---
name: executar-testes
description: Run and interpret Kurumi frontend checks while accounting for its stale Playwright suite and local worktree changes.
---

# Execute tests

Read `AGENTS.md` and `docs/testing.md` first. Inspect `git status --short` before checks; preserve all pre-existing changes. Select the smallest relevant command: lint, build, or Playwright UI test. Playwright needs a separately running Vite server on port 5173.

Treat old tests in `@tests` as stale unless their route/selectors match the current task. Report commands, results, and baseline limitations clearly. Do not alter tests, configuration, application code, dependencies, or Docker merely to obtain a green result without explicit authorization.
