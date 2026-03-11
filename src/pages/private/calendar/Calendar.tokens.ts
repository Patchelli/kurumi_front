export const calendarTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",

  title:
    "text-[18px] font-semibold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  subtitle: "text-[12px] text-[var(--md-sys-color-on-surface-variant)]",
  sectionLabel: "text-[13px] font-medium text-[var(--md-sys-color-on-surface)]",

  segmentedRoot:
    "inline-flex rounded-full bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem: "rounded-full px-4 py-2 text-[11px] font-medium transition",
  segmentedItemActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
  segmentedItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  summaryPill:
    "inline-flex items-center gap-2 rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-3 py-2 text-[11px] text-[var(--md-sys-color-on-surface)]",
  summaryPillAccent:
    "inline-flex items-center gap-2 rounded-full border border-[var(--md-sys-color-primary-container)] bg-[var(--md-sys-color-primary-container)] px-3 py-2 text-[11px] text-[var(--md-sys-color-on-primary-container)]",
  summaryCurrency:
    "inline-flex min-w-[20px] items-center justify-center text-[11px] font-semibold text-[var(--md-sys-color-on-primary-container)]",

  taskCard:
    "rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-3",
  taskTitle: "text-[12px] font-medium text-[var(--md-sys-color-on-surface)]",
  taskReward: "text-[11px] font-medium text-[var(--md-sys-color-secondary)]",

  dotGreen: "bg-[#62B45E]",
  dotPink: "bg-[#D81B60]",
  dotYellow: "bg-[#F4B400]",

  weekNavButton:
    "flex h-8 w-8 items-center justify-center rounded-full text-[var(--md-sys-color-on-surface)] transition hover:bg-[var(--md-sys-color-surface-container-high)]",
  weekRangeLabel: "text-[12px] font-medium text-[var(--md-sys-color-on-surface)]",

  gridHeaderDay: "text-center text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  gridHeaderNumber:
    "mt-1 text-center text-[22px] font-medium leading-none text-[var(--md-sys-color-on-surface)]",
  gridHeaderNumberActive:
    "mx-auto mt-1 flex h-[38px] w-[58px] items-center justify-center rounded-[12px] bg-[var(--md-sys-color-primary-container)] text-[22px] font-medium leading-none text-[var(--md-sys-color-on-primary-container)]",

  timeLabel: "text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  slotCell:
    "h-[30px] rounded-[9px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)]",
  slotCellHighlight:
    "h-[30px] rounded-[9px] border border-[var(--md-sys-color-primary-container)] bg-[var(--md-sys-color-primary-container)]",
} as const;
