---
name: corrigir-responsividade
description: Correct a Kurumi responsive UI issue while preserving the page shell, tokens, and existing visual language.
---

# Correct responsiveness

Read `AGENTS.md`, `docs/ui-layout.md`, `docs/status-of-modules.md`, and inspect the affected page plus a similar current private page. Confirm whether the screen is current, mock, legacy, or evolving before treating it as visual precedent.

Use mobile-first Tailwind breakpoints already present (`sm`, `md`, `lg`, `xl`), page tokens, and CSS variables in `globals.css`. Preserve `Container/Header/Content/PageContentShell` for private pages. Keep desktop behavior intact and avoid broad global CSS changes when a local token/class solves the issue.

Verify the exact reported viewport and adjacent breakpoint behavior. Do not redesign, change unrelated spacing, or introduce new UI frameworks.
