---
name: revisar-codigo
description: Review Kurumi frontend changes against the project’s existing architecture and conventions without rewriting them.
---

# Review code

Read `AGENTS.md`, `docs/frontend-conventions.md`, `docs/reference-examples.md`, and `docs/status-of-modules.md`. Compare a change with the closest consolidated pattern, not merely any nearby code.

Check page/controller/view boundaries; DTO/service/clientRequest/Axios routing; RHF/Zod controls for connected forms; loading/error/toast behavior; private layout; route registration; responsive styling; and scope discipline. Flag React Query adoption, unnecessary Redux, direct page Axios, inferred upload, auth/session changes, use of mocks as contracts, and incidental refactors.

Report findings ordered by impact with file/line evidence. Do not edit unless asked to implement corrections.
