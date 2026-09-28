---
name: adicionar-rota-autenticada
description: Add a Kurumi private route using the existing lazy route registry and token-presence guard.
---

# Add authenticated route

Read `AGENTS.md`, `docs/architecture.md`, `docs/authentication.md`, and `docs/reference-examples.md`. Add the page in the central private route array using the established lazy import form. Do not duplicate `SecurityRoutes`; private routes already receive it.

Preserve the current session contract: `session.accessToken` in localStorage, 401 logout, and 403 redirect. Do not add expiry validation, new roles, or authorization semantics unless explicitly requested. Note that `/` already has a public/private collision; avoid creating equivalent collisions.

Verify unauthenticated redirect, authenticated rendering, navigation/sidebar impact if requested, and fallback behavior.
