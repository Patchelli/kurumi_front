---
name: criar-componente
description: Add a reusable or local Kurumi React component while matching the closest current UI pattern.
---

# Create component

Read `AGENTS.md`, `docs/frontend-conventions.md`, `docs/ui-layout.md`, and `docs/status-of-modules.md`. Determine whether the component belongs locally beside a page or in `src/components`; prefer local widgets unless genuine reuse is demonstrated by the request.

Match the closest current component’s props, naming, Tailwind/CSS-variable styling, tokens, accessibility, loading/error behavior, and breakpoint conventions. Do not introduce a library, global state, new design system, or generic abstraction merely to make code look modern. Legacy components are inventory, not automatic templates.

Verify the component in its requested context and do not reformat unrelated components.
