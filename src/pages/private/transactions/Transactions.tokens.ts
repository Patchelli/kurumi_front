export const transactionsTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",

  title:
    "text-[18px] font-semibold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  subtitle: "text-[12px] text-[var(--md-sys-color-on-surface-variant)]",

  segmentedRoot:
    "inline-flex rounded-full bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem: "rounded-full px-4 py-2 text-[11px] font-medium transition",
  segmentedItemActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
  segmentedItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  primaryButton:
    "inline-flex items-center gap-2 rounded-[12px] bg-[var(--md-sys-color-primary)] px-4 py-2.5 text-[12px] font-medium text-[var(--md-sys-color-on-primary)] hover:brightness-[0.98]",

  searchInput:
    "m3-input h-[40px] w-full rounded-[12px] px-4 text-[12px] text-[var(--md-sys-color-on-surface)] outline-none placeholder:text-[var(--md-sys-color-on-surface-variant)]",
  selectInput:
    "m3-input h-[40px] w-full rounded-[12px] px-4 text-[12px] text-[var(--md-sys-color-on-surface-variant)] outline-none",

  statusTabsRoot:
    "inline-flex rounded-full bg-[var(--md-sys-color-surface-container-high)] p-1",
  statusTab: "rounded-full px-3 py-1.5 text-[10px] font-medium transition",
  statusTabActive:
    "bg-[var(--md-sys-color-surface-bright)] text-[var(--md-sys-color-on-surface)]",
  statusTabInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  list: "flex flex-col gap-2.5",
  row: "rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-3",
  rowIcon:
    "flex h-9 w-9 items-center justify-center rounded-full text-[15px] font-semibold",

  rowIconIncome: "bg-[var(--app-income-bg)] text-[var(--app-income-fg)]",
  rowIconExpense: "bg-[var(--app-expense-bg)] text-[var(--app-expense-fg)]",

  rowTitle:
    "truncate text-[12px] font-medium text-[var(--md-sys-color-on-surface)]",
  rowSubtitle:
    "mt-0.5 flex flex-wrap items-center gap-1 text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  rowMetaDivider: "text-[8px] opacity-70",

  badgePaid:
    "rounded-full bg-[var(--app-success-bg)] px-2 py-1 text-[9px] font-medium text-[var(--app-success-fg)]",
  badgeToPay:
    "rounded-full bg-[var(--app-warning-bg)] px-2 py-1 text-[9px] font-medium text-[var(--app-warning-fg)]",
  badgeLate:
    "rounded-full bg-[#fbe4e6] px-2 py-1 text-[9px] font-medium text-[#b42318]",
  badgeRecurring:
    "whitespace-nowrap rounded-[6px] bg-[var(--app-muted-badge-bg)] px-2 py-1 text-[9px] font-medium text-[var(--app-muted-badge-fg)]",
  badgeMoneyBox:
    "inline-flex items-center gap-1 whitespace-nowrap rounded-[6px] border border-[#9AC300]/40 bg-[color-mix(in_srgb,#C6FF00_12%,white)] px-2 py-1 text-[9px] font-medium text-[#627b00]",

  amountIncome:
    "whitespace-nowrap text-[13px] font-medium text-[var(--app-income-fg)]",
  amountExpense:
    "whitespace-nowrap text-[13px] font-medium text-[var(--md-sys-color-on-surface)]",

  rowAction:
    "text-[12px] text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]",
} as const;
