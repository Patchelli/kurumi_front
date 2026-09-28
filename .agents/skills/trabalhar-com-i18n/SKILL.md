---
name: trabalhar-com-i18n
description: Make a scoped Kurumi i18n change using the existing i18next setup without attempting a wholesale translation migration.
---

# Work with i18n

Read `AGENTS.md`, `docs/status-of-modules.md`, and inspect `src/i18n.ts`, locale JSON files, `LanguageSwitcher`, and the closest translated component. The configured languages are `PtBr`, `En`, and `Es`; localStorage key is `i18nextLng`, and authenticated language changes call `Users/me/language`.

Add/change translation keys consistently across all current locales when the task calls for translated copy. Use `useTranslation` where the nearest translated component does. Most pages are intentionally hard-coded Portuguese today; do not turn an unrelated feature into a global translation migration.

Do not change language identifiers, storage, token-language behavior, or API synchronization without explicit instruction. Verify fallback and each affected locale.
