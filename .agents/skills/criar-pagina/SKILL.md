---
name: criar-pagina
description: Add a Kurumi frontend page by reproducing the closest existing page and route pattern.
---

# Create page

First read `AGENTS.md`, `docs/architecture.md`, `docs/ui-layout.md`, `docs/status-of-modules.md`, and `docs/reference-examples.md`. Find and classify the nearest page before creating files.

For a private page, preserve the applicable shape: `Page → usePageController → PageView → widgets/modals/tokens`, wrapped by `Container`, `Header`, `Content`, and `PageContentShell`. Register routes centrally with lazy imports and use the existing public/private registry. Do not use a mock screen as an API design or copy public-page layout into an authenticated page.

Keep state local unless existing shared UI state is genuinely required. Change only requested files and verify route, responsive layout, loading, empty/error states, and navigation in proportion to the change.
