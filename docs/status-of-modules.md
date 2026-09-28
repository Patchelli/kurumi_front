# Module status

## Consolidated infrastructure — preferred references

- Axios instances/interceptor/client request: `@libs/axios/*`, `@business/service/base/httpHandler.service.ts`.
- Authentication/session/error handling: `Authentication.service.ts`, `localStorageProperty.ts`, `handleStatusResponse.ts`.
- API service/DTO organization: `User.service.ts`, user request/response DTOs.
- RHF controls and validation: `components/input`, `components/select`, login/profile/reset-password/ModalDebts.
- Private shell and global tokens: `Container`, `Header`, `Content`, `PageContentShell`, `globals.css`.

## Mocks — never API contracts

`Home`, `Tasks`, `Goals`, `Calendar`, and `Animals` controllers expose local `mock*` data and client-only mutations. They are useful for local visual composition only. Do not infer endpoints, DTOs, persistence, or authorization from them.

## Incomplete behavior

- Public register validates and shows success but does not call registration service.
- Settings save only logs to the console.
- `ImageUploader` has preview only, no HTTP upload.
- i18n is configured but page copy is mostly hard-coded Portuguese.

Do not finish these without an explicit task.

## Legacy or stale references

- Generic `Table`, `Pagination`, `Filter`, old autocomplete/action/modal components: reusable inventory, but not the common pattern in current private screens.
- `SidebarWrapper` polls a cookie although active session management uses localStorage.
- `@tests` reference removed routes, old IDs, URLs, cookies, and expectations.
- README is template TODO content; Dockerfile ends with an undefined `npm start` script.

## Evolving implementation

Financial transaction DTOs, mapper, service, finance/transation controllers/views/widgets/modals and related local modifications were untracked or modified at diagnosis time. They demonstrate the newest connected domain but are not a stable project-wide standard until reviewed and committed. Preserve them; do not use them to justify unrelated architectural changes.

## Exceptions and traps

- `/` appears in both public and private route arrays.
- Route protection only checks token presence.
- React Query is installed but unused.
- Redux is deliberately narrow.
- `privateFile` is not evidence of a real upload protocol.
