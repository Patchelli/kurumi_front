export const settingsTokens = {
  pageBackground: "bg-[var(--md-sys-color-surface)]",

  title:
    "text-[18px] font-semibold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]",
  subtitle: "text-[12px] text-[var(--md-sys-color-on-surface-variant)]",

  segmentedRoot:
    "inline-flex rounded-full bg-[var(--md-sys-color-surface-container-high)] p-1",
  segmentedItem: "rounded-full px-4 py-2 text-[11px] font-medium transition",
  segmentedItemActive: "bg-[#C6FF00] text-[#242424]",
  segmentedItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container)]",

  pageGrid: "grid grid-cols-1 items-start gap-5 xl:grid-cols-[220px_minmax(0,1fr)]",
  sideMenu:
    "rounded-[16px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] p-2",
  sideMenuItem:
    "flex w-full items-center gap-2 rounded-[12px] px-3 py-2.5 text-left text-[12px] font-medium transition",
  sideMenuItemActive: "bg-[#EEF4CF] text-[#2C2C27]",
  sideMenuItemInactive:
    "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container)]",

  profileCard:
    "rounded-[18px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-4",
  cardTitle: "text-[14px] font-semibold text-[var(--md-sys-color-on-surface)]",

  avatar:
    "flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#C6FF00] text-[18px] font-semibold text-[#2C2C27]",
  profileName: "text-[13px] font-medium text-[var(--md-sys-color-on-surface)]",
  profileEmail: "text-[11px] text-[var(--md-sys-color-on-surface-variant)]",

  subtleButton:
    "inline-flex h-[30px] items-center rounded-[999px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container)]",

  fieldLabel:
    "mb-1.5 block text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  input:
    "h-[34px] w-full rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-3 text-[12px] text-[var(--md-sys-color-on-surface)] outline-none placeholder:text-[var(--md-sys-color-on-surface-variant)]",

  primaryButton:
    "inline-flex h-[30px] items-center rounded-[999px] bg-[#C6FF00] px-4 text-[11px] font-medium text-[#2C2C27] hover:brightness-[0.98]",
} as const;