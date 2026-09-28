# Forms

## Connected-form recipe

```text
Zod schema/type → useForm({ defaultValues, resolver: zodResolver(schema) })
→ existing Input/Select via RHF Controller → validation/submit in controller
→ service → existing toast or response behavior
```

Use form-specific types inferred from Zod where that is the pattern. Keep `control` and `formState.errors` available to the view. Submit handlers usually prevent default, run `trigger()` or `handleSubmit`, call the service, and reset/navigate only after the existing success condition is met.

## Components

`src/components/input/input.tsx` is a React Hook Form `Controller` wrapper supporting text, textarea, checkbox, labels, masks, icons, and errors. `src/components/select/select.tsx` is the matching controlled custom select. Prefer these for a new RHF form instead of hand-wiring equivalent inputs.

Canonical connected examples: login, profile password change, reset-password modal, and ModalDebts. Compare validation mode, masks, and response feedback to the nearest domain rather than imposing one global style.

## Important boundaries

Recent task/goal/transaction modals use local state plus native inputs and manual validation. They are an evolving UI pattern, not a replacement for RHF/Zod in connected forms. Do not convert them incidentally.

`ImageUploader` previews a local image and returns a File only. No canonical HTTP upload flow, `FormData` contract, validation limit enforcement, or server endpoint has been established. Do not invent one.
