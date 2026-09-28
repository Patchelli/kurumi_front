# UI layout and responsiveness

## Private-page shell

The prevailing private-page composition is:

```tsx
<Container>
  <Header title="" pageRoad={[]} rightExtras={<HeaderTopActions />} />
  <Content isLoading={isLoading}>
    <PageContentShell>{/* page content */}</PageContentShell>
  </Content>
</Container>
```

`Container` renders the sidebar and desktop offset. `Content` renders a skeleton while loading and otherwise provides the surface card. `PageContentShell` controls inner width and spacing. Preserve this when adding or changing private pages.

## Styling

Tailwind classes, CSS variables in `src/globals.css`, and page-local `*.tokens.ts` are the current private UI recipe. Tokens package dense repeated class strings and should be extended where the closest current module uses them. Existing legacy components use different Tailwind/material-like styles; compare before choosing them.

Use mobile-first Tailwind breakpoints (`sm`, `md`, `lg`, `xl`) and retain the layout's existing responsive behavior. Do not add a CSS framework, design system, or animation library to solve a local UI task.

## Loading, empty, and error states

Pass page fetch loading to `Content` when the analogous screen does. Recent transactions also use inline error/retry state and a list-specific empty message. Follow the closest behavior; do not add global Redux loading simply for a page-local request.

Public landing/login/register pages are bespoke and must not be used as the template for authenticated layout.
