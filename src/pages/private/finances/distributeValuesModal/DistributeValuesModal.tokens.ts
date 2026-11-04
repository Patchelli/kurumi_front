export const distributeValuesModalTokens = {
  overlay:
    "fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4",

  panel:
    "relative w-[390px] rounded-[18px] bg-[var(--md-sys-color-surface-container)] px-5 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.18)]",

  header: "mb-5 flex items-center justify-between",

  title:
    "text-[15px] font-semibold text-[var(--md-sys-color-on-surface)]",

  iconButton:
    "!h-7 !w-7 rounded-full border-0 bg-transparent p-0 text-[18px] text-[var(--md-sys-color-on-surface-variant)] shadow-none",

  availableRow: "mb-3 flex items-center justify-between gap-4",

  availableLabel:
    "text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",

  availableValue:
    "text-[13px] font-semibold text-[var(--md-sys-color-on-surface)]",
  committedLabel:
    "-mt-1 mb-3 text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  segmentedRoot:
    "mb-4 inline-flex rounded-[12px] bg-[var(--md-sys-color-surface-container-high)] p-1",

  segmentedItem:
    "!h-[26px] rounded-[9px] border-0 px-3 text-[10px] font-semibold shadow-none",

  segmentedItemActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",

  segmentedItemInactive:
    "bg-transparent text-[var(--md-sys-color-on-surface-variant)]",

  content: "flex flex-col gap-3",

  fieldLabel:
    "flex flex-col gap-1.5 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]",

  distributionRow: "grid grid-cols-[1fr_74px] items-end gap-2",

  fieldInput:
    "!h-[42px] !w-full rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[12px] text-[var(--md-sys-color-on-surface)] outline-none shadow-none",

  percentageInput:
    "!h-[42px] !w-full rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[12px] text-[var(--md-sys-color-on-surface)] outline-none shadow-none",

  actions: "mt-4 flex items-center gap-2",

  secondaryButton:
    "!h-[38px] flex-1 rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-transparent text-[12px] font-medium text-[var(--md-sys-color-on-surface)] shadow-none",

  primaryButton:
    "!h-[38px] flex-1 rounded-[12px] border-0 bg-[var(--md-sys-color-primary)] text-[12px] font-semibold text-[var(--md-sys-color-on-primary)] shadow-none",
} as const;
