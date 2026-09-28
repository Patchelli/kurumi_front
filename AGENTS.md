# Kurumi frontend — guide for agents

Read [architecture](docs/architecture.md), [frontend conventions](docs/frontend-conventions.md), [reference examples](docs/reference-examples.md), and the task-specific skill in `.agents/skills/` before changing code.

Before implementation: understand the request; find the closest module; classify it as consolidated, mock, legacy, incomplete, or evolving; use the canonical references; make only necessary changes; and verify proportionally.

- Preserve the current architecture and aliases. Do not modernize, refactor, or fix incidental issues.
- Private pages use `Page → controller/hook → view → widgets/modals/tokens` when applicable.
- HTTP uses `DTO → service → clientRequest → Axios instance`; never call Axios from a page.
- Connected forms use RHF + Zod + existing `Input`/`Select` + service.
- Do not adopt React Query, broaden Redux, infer uploads, alter session/authentication, or turn mocks/legacy/incomplete code into standards without an explicit request.

See [module status](docs/status-of-modules.md) before relying on an existing implementation and [testing](docs/testing.md) before running tests.
