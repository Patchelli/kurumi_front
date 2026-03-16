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
  weekRangeLabel:
    "max-w-[180px] text-center text-[11px] font-medium leading-tight text-[var(--md-sys-color-on-surface)] sm:max-w-none sm:text-[12px]",

  gridHeaderDay:
    "text-center text-[9px] uppercase tracking-[0.02em] text-[var(--md-sys-color-on-surface-variant)] sm:text-[10px]",
  gridHeaderNumber:
    "mt-1 text-center text-[15px] font-medium leading-none text-[var(--md-sys-color-on-surface)] sm:text-[18px] lg:text-[22px]",
  gridHeaderNumberActive:
    "mx-auto mt-1 flex h-[28px] w-full max-w-[34px] items-center justify-center rounded-[10px] bg-[var(--md-sys-color-primary-container)] text-[15px] font-medium leading-none text-[var(--md-sys-color-on-primary-container)] sm:h-[32px] sm:max-w-[42px] sm:text-[18px] lg:h-[38px] lg:max-w-[58px] lg:rounded-[12px] lg:text-[22px]",
  mobileDayCard:
    "rounded-[18px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] p-3",
  mobileDayCardActive:
    "border-[var(--md-sys-color-primary-container)] bg-[var(--md-sys-color-primary-container)]",
  mobileDayHeader:
    "mb-3 flex items-center justify-between gap-2 border-b border-[var(--md-sys-color-outline-variant)] pb-2",
  mobileDayHeaderActive:
    "border-[var(--md-sys-color-primary)]/20",
  mobileDayNumber:
    "flex h-8 min-w-8 items-center justify-center rounded-[10px] bg-[var(--md-sys-color-surface-container-high)] px-2 text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]",
  mobileDayNumberActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",

  timeLabel:
    "text-[9px] tabular-nums text-[var(--md-sys-color-on-surface-variant)] sm:text-[10px]",
  slotCell:
    "h-[24px] rounded-[8px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] sm:h-[26px] lg:h-[30px] lg:rounded-[9px]",
  slotCellHighlight:
    "h-[24px] rounded-[8px] border border-[var(--md-sys-color-primary-container)] bg-[var(--md-sys-color-primary-container)] sm:h-[26px] lg:h-[30px] lg:rounded-[9px]",
} as const;

