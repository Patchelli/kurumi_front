---
name: implementar-feature
description: Implement a scoped Kurumi frontend feature by first classifying and reproducing the relevant established pattern.
---

# Implement feature

Read `AGENTS.md` and the docs relevant to the request. Before editing, identify the closest module and classify it as consolidated, mock, legacy, incomplete, or evolving. Use canonical references from `docs/reference-examples.md`.

Keep private feature structure as `Page → controller/hook → view → widgets/modals/tokens` where applicable. For API work use `DTO → service → clientRequest → Axios`; for connected forms use RHF/Zod and existing controls. Keep page state local by default.

Do not expand scope into refactors, modernization, authentication changes, upload design, React Query adoption, Redux expansion, or completion of unrelated incomplete modules. Make the minimal implementation and verify only affected flows.
