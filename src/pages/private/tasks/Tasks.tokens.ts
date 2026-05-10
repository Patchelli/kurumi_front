export const tasksTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",

  title:
    "text-[18px] font-semibold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  subtitle: "text-[12px] text-[var(--md-sys-color-on-surface-variant)]",

  row: "rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)]",
  rowMuted:
    "rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)]",

  segmentedRoot:
    "inline-flex rounded-[12px] bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem: "rounded-[10px] px-4 py-2 text-[11px] font-medium transition",
  segmentedItemActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
  segmentedItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  headerPill:
    "inline-flex items-center gap-2 rounded-full bg-[var(--md-sys-color-primary-container)] px-4 py-2 text-[11px] whitespace-nowrap text-[var(--md-sys-color-on-primary-container)]",
  walletSummary:
    "inline-flex h-10 items-center gap-2 rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 text-[12px] font-semibold whitespace-nowrap text-[var(--md-sys-color-on-surface)] shadow-[0_8px_24px_rgba(34,38,30,0.06)]",
  walletDivider: "text-[var(--md-sys-color-on-surface-variant)]",

  groupLabel: "text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  groupDotHigh: "bg-[#D81B60]",
  groupDotMedium: "bg-[#F4B400]",
  groupDotLow: "bg-[#62B45E]",

  taskTitle: "text-[13px] font-medium text-[var(--md-sys-color-on-surface)]",
  taskMeta: "text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  taskAction:
    "text-[11px] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]",
  taskDeleteAction:
    "text-[11px] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-error)]",

  rewardPill:
    "rounded-full bg-[var(--md-sys-color-secondary-container)] px-3 py-1 text-[11px] font-medium text-[var(--md-sys-color-on-secondary-container)]",

  badgeBase: "rounded-[5px] px-2 py-[3px] text-[9px] font-semibold leading-none",
  badgeHigh: "bg-[var(--md-sys-color-error)] text-[var(--md-sys-color-on-error)]",
  badgeMedium:
    "bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)]",
  badgeLow:
    "bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)]",

  freqText:
    "text-[9px] font-medium uppercase tracking-[0.02em] text-[var(--md-sys-color-on-surface-variant)]",

  floatingButton:
    "fixed bottom-20 right-4 sm:bottom-6 sm:right-6 flex h-14 w-14 items-center justify-center rounded-[16px] bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] shadow-[0_8px_18px_rgba(0,0,0,0.12)]",
} as const;
