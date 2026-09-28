---
name: criar-formulario
description: Create a connected Kurumi form using the established React Hook Form, Zod, Input, Select, and service recipe.
---

# Create form

Read `AGENTS.md`, `docs/forms.md`, `docs/api-integration.md`, `docs/status-of-modules.md`, and form references. Use the closest connected form, not a local-state mock modal, as the main model.

Use `Zod schema/type → useForm + zodResolver → existing Input/Select Controller wrappers → controller submit → service`. Keep defaults, validation, masks, loading, reset/navigation, inline errors, and toast behavior consistent with the closest flow. Keep service calls out of the view.

Do not infer file upload or multipart behavior. Do not convert existing local-state forms or validation style unless requested. Verify invalid input, submit success, failure feedback, disabled/loading behavior, and mobile layout.
