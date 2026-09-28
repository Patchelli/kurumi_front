---
name: investigar-bug
description: Investigate a Kurumi frontend defect without changing architecture or applying a fix unless requested.
---

# Investigate bug

Read `AGENTS.md`, `docs/status-of-modules.md`, and the closest module before diagnosing. Trace the real path from page/view to controller, service, `clientRequest`, Axios, and endpoint when applicable. Classify every relevant module as consolidated, mock, legacy, incomplete, or evolving; do not diagnose mock output as a failed API contract.

Report evidence, likely cause, scope, and whether the behavior is an intentional current limitation. Do not edit code, modernize, or fix adjacent defects unless the request explicitly includes implementation. Preserve existing local changes.
