export const animalsTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",
  title:
    "text-[18px] font-semibold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  subtitle: "text-[12px] text-[var(--md-sys-color-on-surface-variant)]",
  grid: "grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3",
  card:
    "rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] p-4",
  cardTitle: "text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]",
  cardMeta: "text-[11px] text-[var(--md-sys-color-on-surface-variant)]",
  statusBase: "rounded-full px-2 py-1 text-[9px] font-semibold",
  statusOk: "bg-[var(--app-success-bg)] text-[var(--app-success-fg)]",
  statusAttention: "bg-[var(--app-warning-bg)] text-[var(--app-warning-fg)]",
  statusCritical: "bg-[#fbe4e6] text-[#b42318]",
} as const;
