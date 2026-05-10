export const goalsTokens = {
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
    "inline-flex h-[38px] items-center gap-2 rounded-[12px] bg-[var(--md-sys-color-primary)] px-4 text-[12px] font-medium text-[var(--md-sys-color-on-primary)] hover:brightness-[0.98]",

  rewardCard:
    "rounded-[18px] border border-[var(--md-sys-color-primary-container)] bg-[var(--md-sys-color-primary-container)] px-4 py-4",
  rewardTitle: "text-[12px] font-medium text-[var(--md-sys-color-on-primary-container)]",
  rewardValue: "text-[14px] font-semibold text-[var(--md-sys-color-on-primary-container)]",
  rewardCaption: "text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  rewardHelper: "mt-3 text-[11px] text-[var(--md-sys-color-on-surface)]",

  sectionTitle: "text-[14px] font-medium text-[var(--md-sys-color-on-surface)]",
  sectionIconGreen: "text-[var(--md-sys-color-secondary)]",
  sectionIconBlue: "text-[#4AA3F0]",

  grid: "grid grid-cols-1 gap-3 md:grid-cols-3",
  gridLeisure: "grid grid-cols-1 gap-3 md:grid-cols-2",

  goalCard:
    "w-full rounded-[16px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-4 text-left transition hover:border-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-surface-container)] focus-visible:border-[var(--md-sys-color-primary)]",
  goalIconBoxGreen:
    "flex h-9 w-9 items-center justify-center rounded-[12px] bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]",
  goalIconBoxBlue: "flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#E7F2FE] text-[#4AA3F0]",
  goalTitle: "text-[13px] font-medium text-[var(--md-sys-color-on-surface)]",
  goalMeta:
    "mt-1 flex items-center justify-between text-[11px] text-[var(--md-sys-color-on-surface-variant)]",

  progressTrack: "mt-2 h-[5px] w-full rounded-full bg-[var(--md-sys-color-outline-variant)]",
  progressFillGreen: "h-[5px] rounded-full bg-[#B8F000]",
  progressFillBlue: "h-[5px] rounded-full bg-[#4AA3F0]",

  progressFooter: "mt-2 flex items-center justify-between",
  progressLabel: "text-[11px] text-[var(--md-sys-color-on-surface-variant)]",
  percentBadge:
    "rounded-[6px] bg-[var(--md-sys-color-tertiary-container)] px-2 py-0.5 text-[10px] font-medium text-[var(--md-sys-color-on-tertiary-container)]",
} as const;

