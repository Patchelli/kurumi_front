# Reference examples

Use these files after first checking [module status](status-of-modules.md). “Canonical” below means the strongest available reference for its concern, not permission to refactor surrounding code.

| Concern | Reference | Why |
|---|---|---|
| Page/controller/view | `src/pages/public/login/login.tsx`, `login.controller.tsx`, `login.view.tsx` | Complete composed page with a real service call |
| Private-page composition | `src/pages/private/finances/Finances.tsx`, `Finances.view.tsx` | Current shell/controller/view/module arrangement; evolving domain caveat applies |
| HTTP service | `@business/service/User.service.ts` | Established service organization and all HTTP verbs |
| HTTP wrapper | `@business/service/base/httpHandler.service.ts` | Single request entry point |
| Axios/interceptors | `@libs/axios/axios.instances.ts`, `axios.intercept.ts` | Existing clients, bearer behavior and global failures |
| Authentication | `@business/service/Authentication.service.ts`, `src/routes/security_routes.tsx` | Session persistence and route guard |
| Form | `src/pages/public/login/login.controller.tsx` | RHF + Zod + service submit |
| Input | `src/components/input/input.tsx` | Existing RHF Controller wrapper |
| Select | `src/components/select/select.tsx` | Existing RHF Controller wrapper |
| Validation/modal | `src/components/modals/modalResetPassword/*` | Small connected RHF/Zod modal |
| Complex local form | `src/components/modalDebts/*` | Field arrays, masks, Zod, table integration |
| Private layout | `src/components/container/container.tsx`, `header/header.tsx`, `content/content.tsx`, `pageContentShell/PageContentShell.tsx` | Current private shell |
| Loading | `src/components/content/content.tsx`, `src/components/loading/loading.tsx` | Per-content skeleton and legacy global overlay |
| Toast | `src/utils/toastMessage.ts`, `src/utils/handleStatusResponse.ts` | Domain and HTTP failure feedback |
| Styles/tokens | `src/globals.css`, `src/pages/private/transactions/Transactions.tokens.ts` | Variables/global surfaces and page token pattern |
| Generic modal | `src/components/modals/modalDefault.tsx` | Existing reusable modal primitive |

## Do not use as default references

- Mock modules: `src/pages/private/{home,tasks,goals,calendar,animals}` controllers.
- Incomplete modules: public register submit, settings save, ImageUploader upload behavior.
- Legacy/stale UI/testing: `@tests/**`, Pagination/Filter/Table as page-level standards, SidebarWrapper, README, Dockerfile.
- Evolving work: financial DTO/mapper/service and finance/transactions local changes. They may be a task-specific visual/data reference only after confirming they are intentionally in scope.

## Choice when examples conflict

Prefer, in order: stable shared infrastructure; a live connected module in the same domain; the prevailing current private-page pattern; then legacy reusable components only when the request explicitly matches them. Never infer server behavior from mock UI.
