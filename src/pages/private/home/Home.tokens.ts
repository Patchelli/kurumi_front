export const homeTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",
  pageSectionGap: "gap-4",

  card: "rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] shadow-none",
  cardAccent:
    "rounded-[20px] border border-[color-mix(in_srgb,var(--md-sys-color-primary)_20%,var(--md-sys-color-outline-variant))] bg-[color-mix(in_srgb,var(--md-sys-color-primary)_10%,var(--md-sys-color-surface-bright))] shadow-none",
  cardInner:
    "rounded-[16px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)]",

  sectionTitle: "text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]",
  cardTitle: "text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  cardTitleOnAccent: "text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",

  cardValue: "text-[17px] font-semibold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]",
  cardValueOnAccent:
    "text-[17px] font-semibold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]",

  body: "text-[12px] leading-5 text-[var(--md-sys-color-on-surface-variant)]",
  bodySmall: "text-[11px] leading-4 text-[var(--md-sys-color-on-surface-variant)]",

  icon: "text-[var(--md-sys-color-on-surface-variant)]",
  iconPrimary: "text-[var(--md-sys-color-primary)]",

  subtleButton:
    "rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] transition hover:bg-[var(--md-sys-color-surface-container-high)]",
  primaryButton:
    "rounded-full bg-[var(--md-sys-color-surface-container-high)] px-4 py-2 text-[11px] font-semibold text-[var(--md-sys-color-on-surface)] transition hover:bg-[var(--md-sys-color-surface-container-highest)]",

  segmentedRoot: "inline-flex rounded-full bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem: "rounded-full px-4 py-2 text-[11px] font-medium transition",
  segmentedItemActive: "bg-[#C6FF00] text-[#242424] shadow-none",
  segmentedItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  progressTrack: "h-[5px] w-full rounded-full bg-[var(--md-sys-color-surface-container-highest)]",
  progressBar: "h-[5px] rounded-full bg-[#C6FF00] transition-all",

  listRow:
    "flex items-center justify-between gap-3 rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-4 py-3",
  rewardPill:
    "rounded-full bg-[var(--md-sys-color-secondary-container)] px-3 py-1 text-[11px] font-medium text-[var(--md-sys-color-on-secondary-container)]",

  chartBar:
    "w-5 rounded-t-[4px] rounded-b-[2px] bg-[#7CB342] transition-all sm:w-7",
  chartLabel: "text-[11px] text-[var(--md-sys-color-on-surface-variant)]",
  chartValue: "text-[10px] text-[var(--md-sys-color-on-surface-variant)]",

  heroCircle:
    "mx-auto flex h-[78px] w-[78px] items-center justify-center rounded-full bg-[#C6FF00]",
  heroLine: "h-[12px] rounded-full bg-[var(--md-sys-color-surface-container-highest)]",

  badgeGreen: "bg-[#62B45E]",
  badgeSecondary: "bg-[#D81B60]",
  badgeTertiary: "bg-[#F4B400]",
} as const;

