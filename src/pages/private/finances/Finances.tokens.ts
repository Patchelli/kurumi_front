export const financesTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",

  card: "rounded-[18px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)]",
  cardAccent:
    "rounded-[18px] border border-[var(--md-sys-color-primary-container)] bg-[var(--md-sys-color-primary-container)]",
  inner: "rounded-[14px] bg-[var(--md-sys-color-surface-container)]",

  title:
    "text-[18px] font-semibold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  subtitle: "text-[12px] text-[var(--md-sys-color-on-surface-variant)]",
  sectionTitle: "text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]",
  label: "text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  value:
    "text-[17px] font-semibold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]",
  muted: "text-[11px] text-[var(--md-sys-color-on-surface-variant)]",

  segmentedRoot:
    "inline-flex rounded-[14px] bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem:
    "rounded-[10px] px-5 py-2 text-[12px] font-medium transition-colors duration-150",
  segmentedItemActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] shadow-none",
  segmentedItemInactive:
    "bg-transparent text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)]",

  barOrange: "bg-[#FF7043]",
  lineAccent: "text-[var(--md-sys-color-primary)]",
  lineTrack: "stroke-[var(--md-sys-color-primary)]",
  lineDot: "fill-[var(--md-sys-color-primary)]",

  positive: "text-[var(--app-income-fg)]",
  negative: "text-[var(--md-sys-color-error)]",

  categoryRow:
    "rounded-[12px] bg-[var(--md-sys-color-surface-container)] px-4 py-3",
  primaryActionButton:
    "h-[38px] rounded-full border border-[var(--md-sys-color-primary)] bg-transparent px-4 text-[12px] font-semibold text-[var(--md-sys-color-on-surface)] transition hover:bg-[var(--md-sys-color-primary-container)]",
  linkButton:
    "text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]",
} as const;
