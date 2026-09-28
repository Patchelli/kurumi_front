# Authentication and authorization

## Current flow

`login.controller.tsx` validates credentials with RHF/Zod and calls `authenticationService.generateAccessToken`. The service posts to `Authentication/generate_access_token`, stores the response as `localStorage.session`, updates private Axios Authorization defaults, applies token language, then the controller navigates to `/home`.

The access token is read through `getLocalStorageProperty("session", "accessToken")`. Token claims can be decoded by `getTokenProperty`; language is resolved by `getTokenLanguage`.

## Access guard and responses

`SecurityRoutes` redirects a missing token to `/login?redirect=<path>`. It does not validate expiry or authorization claims. `handleStatusHttpResponse` is the global behavior:

- 401: `logoutMethod()` removes `session` and goes to `/login`.
- 403: goes to `/not-authorized`.
- 400, 429, other errors: toast feedback.

Roles in the sidebar control navigation visibility, not a route authorization layer.

## Rules for agents

Do not change storage key, token shape, redirect behavior, Axios authorization, expiry semantics, role strategy, or 401/403 handling unless explicitly asked. A protected page belongs in the private route registry and must use the existing guard; do not build a second guard.
