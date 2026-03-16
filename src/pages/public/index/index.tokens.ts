export const publicIndexTokens = {
  pageBackground:
    "relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(198,255,0,0.24),transparent_24%),radial-gradient(circle_at_top_right,rgba(58,148,245,0.18),transparent_22%),radial-gradient(circle_at_bottom_center,rgba(98,180,94,0.18),transparent_28%),linear-gradient(180deg,#f7fbef_0%,#f5f1ea_42%,#f6f7f2_100%)] px-4 py-4 sm:px-6 sm:py-6",
  liquidCanvas: "pointer-events-none absolute inset-0 -z-0 overflow-hidden",
  liquidBlobBase: "absolute rounded-full blur-3xl opacity-80 mix-blend-multiply",
  liquidBlobA:
    "-left-24 top-6 h-[340px] w-[340px] bg-[radial-gradient(circle,rgba(198,255,0,0.85)_0%,rgba(198,255,0,0.18)_58%,transparent_78%)] animate-[liquidDrift_13s_ease-in-out_infinite]",
  liquidBlobB:
    "right-[-120px] top-[110px] h-[360px] w-[360px] bg-[radial-gradient(circle,rgba(58,148,245,0.78)_0%,rgba(58,148,245,0.18)_52%,transparent_74%)] animate-[liquidDrift_16s_ease-in-out_infinite_reverse]",
  liquidBlobC:
    "left-[34%] bottom-[-180px] h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(98,180,94,0.72)_0%,rgba(98,180,94,0.16)_54%,transparent_76%)] animate-[liquidPulse_9s_ease-in-out_infinite]",
  grainOverlay:
    "absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(255,255,255,0.42)_100%)] [mask-image:radial-gradient(circle_at_center,black_35%,transparent_85%)]",
  shell: "relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-6 pb-14",
  nav: "flex items-center justify-between gap-4 rounded-[30px] border border-white/70 bg-white/76 px-5 py-3 shadow-[0_20px_60px_rgba(83,109,0,0.08)] backdrop-blur-xl md:px-7",
  navActions: "flex items-center gap-2 sm:gap-3",
  navLogin:
    "!min-h-[44px] !border-transparent !bg-white/94 !px-5 !text-[var(--md-sys-color-on-surface)] !shadow-none hover:!bg-[var(--neutral-200)]",
  navRegister:
    "!min-h-[44px] !border-transparent !bg-[linear-gradient(135deg,#24381a_0%,#17250f_100%)] !px-5 !text-[13px] !tracking-[0.08em] !text-white uppercase !shadow-[0_14px_28px_rgba(31,50,20,0.28)] hover:!brightness-110",
  hero:
    "relative grid gap-8 overflow-hidden rounded-[42px] border border-white/72 bg-[linear-gradient(145deg,rgba(255,255,255,0.9)_0%,rgba(247,255,228,0.94)_35%,rgba(233,244,255,0.92)_100%)] px-6 py-8 shadow-[0_35px_90px_rgba(62,95,0,0.14)] md:grid-cols-[minmax(0,1fr)_minmax(360px,0.95fr)] md:px-8 md:py-10 xl:px-10 xl:py-12",
  heroHalo:
    "pointer-events-none absolute left-[8%] top-[10%] h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(198,255,0,0.38)_0%,rgba(198,255,0,0.08)_58%,transparent_76%)] blur-2xl animate-[liquidPulse_7s_ease-in-out_infinite]",
  heroRing:
    "pointer-events-none absolute right-[6%] top-[6%] h-[260px] w-[260px] rounded-full border border-white/60 bg-[conic-gradient(from_80deg,rgba(58,148,245,0.28),rgba(198,255,0,0.2),rgba(58,148,245,0.28))] opacity-80 blur-[1px] animate-[spin_24s_linear_infinite]",
  heroContent: "relative z-10 max-w-[620px]",
  eyebrow:
    "inline-flex rounded-full border border-[rgba(43,43,40,0.08)] bg-white/88 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--secondary-700)] shadow-[0_10px_24px_rgba(129,225,104,0.12)]",
  title:
    "mt-5 max-w-[12ch] text-[40px] font-black leading-[0.92] tracking-[-0.06em] text-[var(--md-sys-color-on-surface)] sm:text-[56px] xl:text-[72px]",
  highlight:
    "inline-flex rounded-[24px] bg-[linear-gradient(135deg,#c6ff00_0%,#b1ec1c_100%)] px-3 py-1 text-[var(--md-sys-color-on-primary)] shadow-[0_12px_26px_rgba(198,255,0,0.4)]",
  body:
    "mt-5 max-w-[54ch] text-[16px] leading-8 text-[var(--neutral-800)] sm:text-[18px]",
  heroActions: "mt-8 flex flex-col gap-3 sm:flex-row sm:items-center",
  actionPrimary:
    "!min-h-[54px] !border-transparent !bg-[linear-gradient(135deg,#24381a_0%,#1d2f15_100%)] !px-7 !text-[13px] !tracking-[0.08em] !text-white uppercase !shadow-[0_18px_36px_rgba(31,50,20,0.28)] hover:!brightness-110",
  actionSecondary:
    "!min-h-[54px] !px-7 !text-[13px] !tracking-[0.08em] uppercase !bg-white/92 !text-[var(--neutral-900)] !border-white hover:!bg-[var(--neutral-200)]",
  statRow: "mt-8 grid gap-3 sm:grid-cols-3",
  statCard:
    "rounded-[24px] border border-white/72 bg-white/84 px-4 py-4 shadow-[0_14px_30px_rgba(17,24,39,0.07)] backdrop-blur",
  statValue: "text-[28px] font-black tracking-[-0.05em] text-[var(--secondary-700)]",
  statLabel:
    "mt-1 text-[13px] font-semibold leading-5 text-[var(--md-sys-color-on-surface-variant)]",
  heroArt: "relative flex min-h-[520px] items-center justify-center px-2",
  glowOrb:
    "absolute inset-x-[12%] top-[4%] h-[68%] rounded-full bg-[radial-gradient(circle,rgba(198,255,0,0.54)_0%,rgba(198,255,0,0.08)_56%,transparent_76%)] blur-[56px] animate-[liquidPulse_8s_ease-in-out_infinite]",
  stageShell:
    "relative grid w-full max-w-[520px] gap-4 md:grid-cols-[0.88fr_1.12fr] md:grid-rows-[auto_auto]",
  stageSummary:
    "relative rounded-[30px] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.9)_0%,rgba(246,255,218,0.92)_100%)] p-5 shadow-[0_24px_60px_rgba(54,76,14,0.14)] md:translate-y-8",
  summaryLabel:
    "text-[11px] font-black uppercase tracking-[0.14em] text-[var(--secondary-700)]",
  summaryValue: "mt-3 text-[44px] font-black leading-none tracking-[-0.06em] text-[var(--neutral-900)]",
  summaryText: "mt-2 text-[14px] leading-6 text-[var(--neutral-700)]",
  summaryBars: "mt-5 space-y-3",
  summaryBarRow: "space-y-2",
  summaryBarLabel: "flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--neutral-700)]",
  summaryBarTrack: "h-3 rounded-full bg-[var(--neutral-200)] p-[3px]",
  summaryBarFill: "h-full rounded-full",
  artCard:
    "relative row-span-2 rounded-[36px] border border-white/75 bg-[linear-gradient(160deg,rgba(34,50,22,0.98)_0%,rgba(30,47,21,0.96)_45%,rgba(35,88,81,0.92)_100%)] p-5 text-white shadow-[0_36px_86px_rgba(31,50,20,0.28)]",
  artCardTop: "flex items-start justify-between gap-4",
  artBadge:
    "inline-flex rounded-full bg-white/12 px-3 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-white/86",
  artBadgeSoft:
    "rounded-[20px] border border-white/10 bg-white/10 px-4 py-3 text-right backdrop-blur",
  artBadgeNumber: "text-[28px] font-black leading-none tracking-[-0.05em] text-[var(--yellow-300)]",
  artBadgeText: "mt-1 text-[12px] font-semibold text-white/72",
  artHeadline: "mt-6 max-w-[12ch] text-[34px] font-black leading-[0.95] tracking-[-0.05em]",
  artBody: "mt-3 max-w-[30ch] text-[14px] leading-6 text-white/78",
  missionList: "mt-6 space-y-3",
  missionItem:
    "flex items-start gap-3 rounded-[24px] border border-white/12 bg-white/8 px-4 py-4 backdrop-blur",
  missionBullet:
    "mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#c6ff00_0%,#81e168_100%)] text-[11px] font-black uppercase text-[var(--md-sys-color-on-primary)]",
  missionTitle: "text-[15px] font-extrabold text-white",
  missionText: "mt-1 text-[13px] leading-5 text-white/70",
  floatingBadge:
    "relative rounded-[28px] border border-white/75 bg-white/86 p-4 shadow-[0_18px_40px_rgba(17,24,39,0.08)] backdrop-blur-xl",
  badgeLeft: "rotate-[-4deg] md:-translate-x-4 md:-translate-y-2 animate-[floatUp_7s_ease-in-out_infinite]",
  badgeRight: "rotate-[5deg] md:translate-x-2 animate-[floatUp_8s_ease-in-out_infinite_0.5s]",
  miniLabel: "text-[11px] font-black uppercase tracking-[0.14em] text-[var(--neutral-700)]",
  miniValue: "mt-2 text-[18px] font-black text-[var(--neutral-900)]",
  miniText: "mt-1 text-[13px] leading-5 text-[var(--neutral-700)]",
  sectionStack: "grid gap-6 xl:grid-cols-[minmax(0,1.06fr)_minmax(320px,0.94fr)]",
  storyPanel:
    "rounded-[34px] border border-white/70 bg-white/82 p-6 shadow-[0_24px_60px_rgba(17,24,39,0.06)] backdrop-blur-xl sm:p-7",
  sectionEyebrow: "text-[11px] font-black uppercase tracking-[0.16em] text-[var(--secondary-700)]",
  sectionTitle:
    "mt-3 text-[30px] font-black tracking-[-0.05em] text-[var(--neutral-900)] sm:text-[38px]",
  sectionBody: "mt-3 max-w-[58ch] text-[16px] leading-7 text-[var(--neutral-700)]",
  featureGrid: "mt-7 grid gap-4 md:grid-cols-2",
  featureCard:
    "rounded-[26px] border border-white/72 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbf5_100%)] p-5 shadow-[0_14px_28px_rgba(17,24,39,0.05)] transition-transform duration-300 hover:-translate-y-1",
  featureIcon:
    "inline-flex h-12 w-12 items-center justify-center rounded-[16px] text-[12px] font-black uppercase tracking-[0.12em] shadow-[inset_0_-4px_0_rgba(0,0,0,0.06)]",
  featureTitle: "mt-4 text-[18px] font-extrabold text-[var(--neutral-900)]",
  featureText: "mt-2 text-[14px] leading-6 text-[var(--neutral-700)]",
  galleryPanel:
    "relative overflow-hidden rounded-[34px] border border-white/16 bg-[linear-gradient(145deg,#1c2b13_0%,#28451d_44%,#245c5a_100%)] p-6 text-white shadow-[0_28px_70px_rgba(24,47,20,0.26)] sm:p-7",
  quoteGlow:
    "pointer-events-none absolute -right-10 -top-10 h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle,rgba(198,255,0,0.4)_0%,rgba(198,255,0,0.12)_52%,transparent_74%)] blur-3xl animate-[liquidPulse_10s_ease-in-out_infinite]",
  quoteBadge:
    "inline-flex rounded-full bg-white/14 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/86",
  quoteText: "mt-5 text-[24px] font-black leading-[1.08] tracking-[-0.04em]",
  quoteAuthor: "mt-3 text-[14px] font-semibold text-white/76",
  galleryRail: "mt-7 grid gap-4 sm:grid-cols-2",
  galleryCard:
    "rounded-[28px] border border-white/12 bg-white/10 p-4 backdrop-blur",
  galleryCardTall: "sm:translate-y-8",
  galleryFrame:
    "rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.04)_100%)] p-4",
  galleryTop: "flex items-center justify-between gap-3",
  galleryChip:
    "inline-flex rounded-full bg-white/12 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white/78",
  galleryDots: "flex items-center gap-1.5",
  galleryDot: "h-2.5 w-2.5 rounded-full bg-white/38",
  galleryVisual:
    "mt-4 rounded-[22px] bg-[linear-gradient(180deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.04)_100%)] p-4",
  galleryColumns: "grid grid-cols-3 gap-3",
  galleryColumn: "space-y-3",
  galleryBlock: "rounded-[18px] bg-white/14",
  galleryMeta: "mt-4 flex items-center justify-between gap-3",
  galleryTitle: "text-[16px] font-extrabold text-white",
  galleryDesc: "mt-1 text-[13px] leading-5 text-white/72",
  galleryScore: "text-[20px] font-black tracking-[-0.05em] text-[var(--yellow-300)]",
  showcase:
    "grid gap-6 rounded-[36px] border border-white/72 bg-[linear-gradient(145deg,rgba(255,255,255,0.82)_0%,rgba(250,250,248,0.92)_100%)] p-6 shadow-[0_28px_75px_rgba(17,24,39,0.06)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] sm:p-7",
  showcaseLead: "max-w-[34ch]",
  mosaic: "grid gap-4 sm:grid-cols-2",
  mosaicCard:
    "rounded-[28px] border border-white/72 bg-white/88 p-4 shadow-[0_14px_30px_rgba(17,24,39,0.05)]",
  mosaicCardTall: "sm:row-span-2",
  mosaicLabel: "text-[11px] font-black uppercase tracking-[0.14em] text-[var(--neutral-700)]",
  mosaicValue: "mt-3 text-[32px] font-black leading-none tracking-[-0.05em] text-[var(--neutral-900)]",
  mosaicText: "mt-3 text-[14px] leading-6 text-[var(--neutral-700)]",
  pillRow: "mt-4 flex flex-wrap gap-2",
  pill:
    "rounded-full border border-[rgba(43,43,40,0.08)] bg-[var(--neutral-100)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--neutral-700)]",
  metricGrid: "mt-4 grid gap-3",
  metricCard:
    "rounded-[20px] bg-[linear-gradient(180deg,#f5f9de_0%,#eef5d2_100%)] px-4 py-4",
  metricTitle: "text-[13px] font-extrabold text-[var(--neutral-900)]",
  metricText: "mt-1 text-[13px] leading-5 text-[var(--neutral-700)]",
  roadmapShell:
    "grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start",
  roadmapPanel:
    "rounded-[34px] border border-white/72 bg-white/84 p-6 shadow-[0_24px_60px_rgba(17,24,39,0.06)] backdrop-blur-xl sm:p-7",
  roadmap: "mt-7 space-y-4",
  roadmapStep:
    "flex items-start gap-4 rounded-[26px] bg-[linear-gradient(180deg,#fafaf8_0%,#f2f4ef_100%)] px-4 py-4",
  roadmapNumber:
    "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#24381a_0%,#1d2f15_100%)] text-[18px] font-black text-white",
  roadmapTitle: "text-[16px] font-extrabold text-[var(--neutral-900)]",
  roadmapText: "mt-1 text-[14px] leading-6 text-[var(--neutral-700)]",
  spotlightStack: "grid gap-4",
  spotlightCard:
    "rounded-[30px] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.92)_0%,rgba(248,255,227,0.88)_100%)] p-5 shadow-[0_18px_40px_rgba(17,24,39,0.05)]",
  spotlightAccent:
    "rounded-[30px] border border-[rgba(255,255,255,0.18)] bg-[linear-gradient(145deg,#203015_0%,#17250f_100%)] p-5 text-white shadow-[0_22px_56px_rgba(31,50,20,0.24)]",
  spotlightTitle: "text-[22px] font-black tracking-[-0.04em]",
  spotlightText: "mt-3 text-[14px] leading-6 text-white/76",
  spotlightList: "mt-5 space-y-3",
  spotlightItem: "flex items-center justify-between gap-4 rounded-[20px] bg-white/10 px-4 py-3",
  spotlightItemTitle: "text-[13px] font-bold uppercase tracking-[0.12em] text-white/76",
  spotlightItemValue: "text-[18px] font-black text-[var(--yellow-300)]",
  cta:
    "grid gap-5 rounded-[38px] border border-white/80 bg-[linear-gradient(135deg,#c6ff00_0%,#e8ff8c_50%,#b9f1ff_100%)] px-6 py-7 text-[var(--md-sys-color-on-primary)] shadow-[0_24px_70px_rgba(162,214,32,0.28)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:px-8",
  ctaTitle: "text-[32px] font-black leading-[0.98] tracking-[-0.05em]",
  ctaText:
    "mt-3 max-w-[48ch] text-[15px] font-semibold leading-7 text-[rgba(39,48,0,0.78)]",
  ctaActions: "flex flex-col gap-3 sm:flex-row",
  ctaPrimary:
    "!min-h-[52px] !border-transparent !bg-[linear-gradient(135deg,#203015_0%,#17250f_100%)] !px-6 !text-white !tracking-[0.08em] uppercase hover:!brightness-110",
  ctaSecondary:
    "!min-h-[52px] !border-[rgba(39,48,0,0.18)] !bg-white/74 !px-6 !text-[var(--md-sys-color-on-primary)] !tracking-[0.08em] uppercase hover:!bg-white",
} as const;
