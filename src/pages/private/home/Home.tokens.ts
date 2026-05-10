export const homeTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",
  pageSectionGap: "gap-4",

  card:
    "rounded-[16px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] shadow-none",
  cardAccent:
    "rounded-[16px] border border-[#C6FF00] bg-[color-mix(in_srgb,#C6FF00_12%,var(--md-sys-color-surface-bright))] shadow-none",
  cardInner:
    "rounded-[12px] bg-[var(--md-sys-color-surface-container)]",

  sectionTitle:
    "text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]",
  cardTitle:
    "text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  cardTitleOnAccent:
    "text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]",

  cardValue:
    "text-[22px] font-medium tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  cardValueOnAccent:
    "text-[22px] font-medium tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",

  body:
    "text-[12px] leading-5 text-[var(--md-sys-color-on-surface-variant)]",
  bodySmall:
    "text-[10px] leading-4 text-[var(--md-sys-color-on-surface-variant)]",

  icon: "text-[17px] text-[var(--md-sys-color-on-surface-variant)]",
  iconPrimary: "text-[17px] text-[var(--md-sys-color-primary)]",

  subtleButton:
    "rounded-full px-2 py-1 text-[10px] font-medium text-[var(--md-sys-color-on-surface-variant)] underline underline-offset-2 transition hover:bg-[var(--md-sys-color-surface-container-high)]",
  primaryButton:
    "rounded-full bg-[#C6FF00] px-4 py-2 text-[11px] font-semibold text-[#242424] transition hover:opacity-90",

  segmentedRoot:
    "inline-flex rounded-[16px] bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem:
    "rounded-[13px] px-5 py-2 text-[12px] font-medium transition",
  segmentedItemActive:
    "bg-[#9AC300] text-[#202020] shadow-[0_6px_18px_rgba(0,0,0,0.12)]",
  segmentedItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  progressTrack:
    "h-[6px] w-full rounded-full bg-[var(--md-sys-color-surface-container-highest)]",
  progressBar: "h-[6px] rounded-full bg-[#C6FF00] transition-all",

  listRow:
    "flex items-center justify-between gap-3 rounded-[12px] bg-[var(--md-sys-color-surface-container-low)] px-4 py-3",
  rewardPill:
    "rounded-full bg-[color-mix(in_srgb,#C6FF00_26%,var(--md-sys-color-surface-bright))] px-3 py-1 text-[11px] font-medium text-[#5C7F00]",

  chartBar:
    "w-8 rounded-t-[2px] bg-[#C6FF00] transition-all",
  chartLabel: "text-[10px] text-[var(--md-sys-color-on-surface-variant)]",
  chartValue: "text-[9px] text-[var(--md-sys-color-on-surface-variant)]",

  heroCircle:
    "mx-auto flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[#C6FF00]",
  heroLine:
    "h-[12px] rounded-full bg-[var(--md-sys-color-surface-container-highest)]",

  badgeGreen: "bg-[#62B45E]",
  badgeSecondary: "bg-[#D81B60]",
  badgeTertiary: "bg-[#F4B400]",
} as const;