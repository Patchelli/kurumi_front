export const goalDetailModalTokens = {
  overlay:
    "fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4",

  panel:
    "relative max-h-[calc(100vh-32px)] w-[330px] overflow-y-auto rounded-[16px] bg-[var(--md-sys-color-surface-container)] px-5 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.18)]",

  header: "mb-5 flex items-center justify-between",

  title:
    "text-[18px] font-semibold text-[var(--md-sys-color-on-surface)]",

  iconButton:
    "!h-7 !w-7 !min-h-0 rounded-full border-0 bg-transparent p-0 text-[18px] text-[var(--md-sys-color-on-surface-variant)] shadow-none outline-none",

  content: "flex flex-col gap-3",

  fieldWrapper: "flex flex-col gap-1.5",

  fieldLabel:
    "text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",

  fieldInput:
    "!h-[36px] !w-full rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-high)] px-3 text-[13px] text-[var(--md-sys-color-on-surface)] outline-none",

  chipGroup: "flex flex-wrap items-center gap-1.5",

  chip:
    "!h-[24px] rounded-full border-0 px-3 text-[11px] font-semibold shadow-none",

  chipActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",

  chipInactive:
    "bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)]",

  quickValues: "flex items-center gap-2",

  quickValue:
    "!h-[26px] rounded-full border-0 bg-[var(--md-sys-color-surface-container-highest)] px-3 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] shadow-none",

  actions: "mt-4 flex items-center gap-2",

  secondaryButton:
    "!h-[36px] flex-1 rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-transparent text-[13px] font-semibold text-[var(--md-sys-color-on-surface)] shadow-none",

  primaryButton:
    "!h-[36px] flex-1 rounded-[12px] border-0 bg-[var(--md-sys-color-primary)] text-[13px] font-semibold text-[var(--md-sys-color-on-primary)] shadow-none",
} as const;
