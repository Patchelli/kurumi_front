export const createTaskModalTokens = {
  overlay:
    "fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 py-6",
  panel:
    "w-full max-w-[720px] rounded-[14px] bg-[var(--md-sys-color-surface-bright)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)]",
  header: "flex items-center justify-between",
  title: "text-[18px] font-semibold text-[var(--md-sys-color-on-surface)]",
  iconButton:
    "flex h-7 w-7 items-center justify-center rounded-full text-[18px] text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]",
  content: "mt-5 flex flex-col gap-3",
  fieldLabel:
    "flex flex-col gap-1.5 text-[12px] font-medium text-[var(--md-sys-color-on-surface-variant)]",
  fieldInput:
    "h-[42px] rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-3 text-[16px] text-[var(--md-sys-color-on-surface)] outline-none placeholder:text-[var(--md-sys-color-outline)] focus:border-[var(--md-sys-color-primary)]",
  chipGroup: "flex flex-wrap gap-2",
  chip:
    "h-[28px] rounded-[10px] px-3 text-[11px] font-semibold transition",
  dayChip:
    "create-task-modal-day-chip h-[28px] min-w-0 rounded-[10px] px-0 text-[11px] font-semibold transition",
  chipActive:
    "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]",
  chipInactive:
    "create-task-modal-chip-inactive bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)]",
  repeatWrapper:
    "create-task-modal-repeat flex flex-col gap-2 rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] p-3",
  repeatRow:
    "grid grid-cols-[62px_116px_repeat(7,minmax(34px,1fr))] items-center gap-2",
  repeatDaysContainer: "contents",
  repeatSmallInput:
    "create-task-modal-select h-[42px] w-full rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-2 text-[16px] text-[var(--md-sys-color-on-surface)] outline-none focus:border-[var(--md-sys-color-primary)]",
  repeatTypeInput:
    "create-task-modal-select h-[42px] w-full rounded-[14px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-2 text-[16px] text-[var(--md-sys-color-on-surface)] outline-none focus:border-[var(--md-sys-color-primary)]",
  grid3: "grid grid-cols-[1.2fr_1fr_1fr] gap-3",
  grid2: "grid grid-cols-2 gap-3",
  grid4: "grid grid-cols-4 gap-3",
  actions: "mt-5 grid grid-cols-2 gap-3",
  secondaryButton:
    "h-[40px] rounded-[12px] border border-[var(--md-sys-color-outline-variant)] bg-transparent text-[13px] font-semibold text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-surface-container-high)]",
  primaryButton:
    "h-[40px] rounded-[12px] bg-[var(--md-sys-color-primary)] text-[13px] font-semibold text-[var(--md-sys-color-on-primary)] hover:opacity-90",
} as const;
