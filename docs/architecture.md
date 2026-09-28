# Architecture

## Stack and execution

React 18.3, TypeScript 5 (`strict`), Vite 7, npm/package-lock, React Router 7, React Hook Form/Zod, Axios, Redux Toolkit, Tailwind 4, i18next, React Toastify, Playwright, PWA and sitemap plugins. Entry is `src/main.tsx`; `App.tsx` provides Helmet and the PWA install toast.

Use aliases defined identically in `vite.config.ts` and `tsconfig.json`: `@src`, `@pages`, `@components`, `@hooks`, `@utils`, `@business`, `@services`, `@dtos`, `@axios`, `@store`, and related aliases. Do not introduce relative-import rewrites or new alias schemes.

## Layers

```text
src/pages              public and private screen composition
src/components         reusable UI and layout primitives
src/hooks/utils        client-side behavior and helpers
@business/dto          API request/response types and shared domain types
@business/service      domain service functions
@business/mappers      API/UI transforms where required
@libs/axios            instances, interceptor, request builder
@libs/redux            small global UI state only
src/routes             lazy route registry and access guard
```

The intended API path is `view → controller/hook → service → clientRequest → Axios instance → endpoint`. The page must not call Axios directly.

## Page shape

Private modules commonly have a page composition file, controller hook, view, widgets, tokens, and local modals. Preserve this shape when the closest comparable module has it:

```text
Feature.tsx → useFeatureController → Feature.view.tsx → Feature.widgets.tsx
                                               └→ featureModal/*
```

Public pages have bespoke layouts and are not evidence that a private page should omit `Container/Header/Content`.

## Routing

Routes are centrally declared in `src/routes/imports/`, lazy loaded, and divided into public/private arrays. `SecurityRoutes` currently checks for `session.accessToken` in localStorage. It is a presence guard, not a claim/expiry/role guard. Keep routing changes local to the registry and preserve its lazy pattern.

## State

Local React state is the normal state mechanism for screens. Redux contains only loading, sidebar, and mobile footer UI state. React Query is installed but unused; do not introduce it automatically.

## Configuration and build

Vite reads `VITE_PUBLIC_API_URL`, `VITE_PUBLIC_API_URL_GATEWAY`, and `VITE_SYSTEM_ORIGIN`. Environment files exist for development, homolog, qa, and production. Build configuration also enables image tools, sitemap, and PWA. Do not edit these as part of ordinary feature work.
