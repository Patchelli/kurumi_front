# Frontend conventions

## Mandatory discovery before edits

1. Understand the user request and scope.
2. Find the closest existing module.
3. Classify it with [module status](status-of-modules.md): consolidated, mock, legacy, incomplete, or evolving.
4. Read the applicable canonical file in [reference examples](reference-examples.md).
5. Reproduce the prevailing pattern, changing only what the request needs.
6. Verify the changed behavior without unrelated cleanup.

Existence alone does not make code canonical. Prefer repeated, connected infrastructure over a visually recent isolated screen.

## Naming and files

Existing names are mixed: established public/legacy files commonly use lowercase names; newer private pages use PascalCase page/view/controller/widget/token names. Follow the closest live module rather than renaming neighboring files. Keep domain DTOs under `@business/dto/{request,response}`, services in `@business/service`, and mappers in `@business/mappers`.

## Controllers and views

Keep async calls, state, filtering, mapping, and event handlers in the controller/hook. Keep the view declarative and receive its data/handlers through props. Widgets hold presentational subparts. Do not extract a new abstraction merely for stylistic preference.

## Scope constraints

- Do not modernize/refactor existing code unless requested.
- Do not complete TODO-like, mock, or incomplete behavior as a side effect.
- Do not fix incidental defects encountered while implementing another request.
- Do not use a mocked UI as an API contract.
- Do not treat legacy reusable components as mandatory for a new page without comparing the current private-page pattern.

## Feedback and accessibility

Use the project toast helper or existing inline error/retry pattern selected by the comparable flow. Preserve labels, `role="alert"`, button types, and existing responsive breakpoints where present.
