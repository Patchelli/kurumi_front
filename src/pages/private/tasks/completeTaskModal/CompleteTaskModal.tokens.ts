export const completeTaskModalTokens = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 py-6",
  panel:
    "w-full max-w-[380px] rounded-[12px] bg-[var(--md-sys-color-surface-bright)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.18)]",
  header: "flex items-center justify-between gap-3",
  title: "text-[18px] font-semibold text-[var(--md-sys-color-on-surface)]",
  iconButton:
    "flex h-7 w-7 items-center justify-center rounded-full text-[18px] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]",
  content: "mt-5 flex flex-col gap-4",
  fieldLabel:
    "flex flex-col gap-2 text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  fieldInput:
    "h-[42px] rounded-[10px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-3 text-[13px] text-[var(--md-sys-color-on-surface)] outline-none placeholder:text-[var(--md-sys-color-outline)] focus:border-[var(--md-sys-color-primary)]",
  chipGroup: "flex items-center gap-2",
  chip:
    "h-[30px] rounded-[10px] px-4 text-[11px] font-semibold transition",
  chipActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
  chipInactive:
    "bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)]",
  actions: "mt-5 grid grid-cols-2 gap-3",
  secondaryButton:
    "h-[42px] rounded-[10px] border border-[var(--md-sys-color-outline-variant)] bg-transparent text-[13px] font-semibold text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]",
  primaryButton:
    "h-[42px] rounded-[10px] bg-[var(--md-sys-color-primary)] text-[13px] font-semibold text-[var(--md-sys-color-on-primary)] hover:opacity-90",
} as const;
