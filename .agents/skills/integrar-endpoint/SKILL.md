---
name: integrar-endpoint
description: Integrate a Kurumi API endpoint through DTOs, service, clientRequest, and the existing Axios instances.
---

# Integrate endpoint

Read `AGENTS.md`, `docs/api-integration.md`, `docs/authentication.md`, `docs/status-of-modules.md`, and the closest domain service. Confirm the endpoint contract supplied by the task; never derive it from mocked screens.

Implement the existing chain only: request/response DTOs under `@business/dto`, focused domain service under `@business/service`, `clientRequest<T>`, and the appropriate existing instance. Controllers call services; pages and views never call Axios directly. Use existing method/query conventions and add mapping only when UI/API shapes differ.

Do not create Axios clients, interceptors, React Query hooks, speculative FormData uploads, or auth changes. Verify success, expected error feedback, and 401/403 behavior without modifying global session semantics.
