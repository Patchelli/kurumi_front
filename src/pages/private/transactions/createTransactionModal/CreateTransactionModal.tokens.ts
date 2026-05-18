export const createTransactionModalTokens = {
  overlay:
    "fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4",

  panel:
    "relative w-[360px] rounded-[18px] bg-[var(--md-sys-color-surface-container)] px-5 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.18)]",

  header: "mb-5 flex items-center justify-between",

  title:
    "text-[15px] font-semibold text-[var(--md-sys-color-on-surface)]",

  iconButton:
    "!h-7 !w-7 rounded-full border-0 bg-transparent p-0 text-[18px] text-[var(--md-sys-color-on-surface-variant)] shadow-none",

  content: "flex flex-col gap-3",

  fieldLabel:
    "flex flex-col gap-1.5 text-[10px] font-medium text-[var(--md-sys-color-on-surface-variant)]",

  fieldInput:
    "!h-[42px] !w-full rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[16px] text-[var(--md-sys-color-on-surface)] outline-none shadow-none",

  selectInput:
    "!h-[42px] !w-full rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[16px] text-[var(--md-sys-color-on-surface)] outline-none shadow-none",

  chipGroup: "flex items-center gap-2",

  chip:
    "!h-[24px] rounded-full border-0 px-3 text-[10px] font-semibold shadow-none",

  chipActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",

  chipInactive:
    "bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)]",

  gridValueDate: "grid grid-cols-[1fr_130px] gap-2",

  gridStatusRecurring: "grid grid-cols-[1fr_auto] items-end gap-3",

  checkboxLabel:
    "flex h-[42px] items-center gap-2 text-[11px] font-medium text-[var(--md-sys-color-on-surface)]",

  checkbox:
    "h-4 w-4 accent-[var(--md-sys-color-primary)]",

  actions: "mt-3 flex items-center gap-2",

  secondaryButton:
    "!h-[38px] flex-1 rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-transparent text-[12px] font-medium text-[var(--md-sys-color-on-surface)] shadow-none",

  primaryButton:
    "!h-[38px] flex-1 rounded-[12px] border-0 bg-[var(--md-sys-color-primary)] text-[12px] font-semibold text-[var(--md-sys-color-on-primary)] shadow-none",
} as const;
