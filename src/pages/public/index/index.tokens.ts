export const publicIndexTokens = {
  // ─── Page ─────────────────────────────────────────────────────────────────
  page: "min-h-screen overflow-x-hidden bg-[#f4f5ef] text-[#1d211b]",

  // ─── Hero ─────────────────────────────────────────────────────────────────
  heroSection:
    "relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24",
  heroBlobGreen:
    "blob-a pointer-events-none absolute -left-24 -top-16 h-[300px] w-[300px] rounded-full bg-[#c6ff00]/22 blur-3xl sm:-left-40 sm:-top-20 sm:h-[520px] sm:w-[520px]",
  heroBlobPurple:
    "blob-b pointer-events-none absolute -right-24 top-1/3 h-[320px] w-[320px] rounded-full bg-[#a78bfa]/16 blur-3xl sm:-right-48 sm:h-[640px] sm:w-[640px]",
  heroBlobGreenSoft:
    "blob-c pointer-events-none absolute -bottom-16 left-1/4 h-[240px] w-[240px] rounded-full bg-[#c6ff00]/10 blur-3xl sm:left-1/3 sm:h-[420px] sm:w-[420px]",
  heroBlobWhite:
    "pointer-events-none absolute right-1/4 top-1/4 h-[140px] w-[140px] rounded-full bg-white/55 blur-2xl sm:h-[220px] sm:w-[220px]",
  heroInner: "relative z-10 mx-auto max-w-[840px] text-center",
  heroBrand:
    "mx-auto mb-9 flex h-[76px] w-[76px] items-center justify-center rounded-[24px] bg-[#1d2c16] text-[#c6ff00] shadow-[0_24px_60px_rgba(29,44,22,0.32)]",
  heroBrandIcon: "h-9 w-9",
  heroEyebrow: "text-[11px] font-black uppercase tracking-[0.32em] text-[#68705e]",
  heroHeading:
    "mt-4 text-[40px] font-black leading-[0.97] tracking-[-0.05em] sm:text-[64px] lg:text-[84px]",
  heroHeadingAccent: "gradient-green",
  heroSubtitle:
    "mx-auto mt-6 max-w-[580px] text-[17px] leading-[1.82] text-[#687064] sm:text-[19px]",
  heroSubtitleStrong: "font-semibold text-[#40473c]",
  heroCtas: "mt-11 flex flex-col items-center gap-4 sm:flex-row sm:justify-center",
  heroCtaGreen:
    "cta-btn group flex items-center gap-3 rounded-[18px] bg-[#1d2c16] px-8 py-[15px] text-[15px] font-bold text-white shadow-[0_14px_36px_rgba(29,44,22,0.28)]",
  heroCtaPurple:
    "cta-btn group flex items-center gap-3 rounded-[18px] bg-[#3d2c69] px-8 py-[15px] text-[15px] font-bold text-white shadow-[0_14px_36px_rgba(61,44,105,0.28)]",
  heroCtaIconGreen: "h-5 w-5 text-[#c6ff00]",
  heroCtaIconPurple: "h-5 w-5 text-[#c6ff00]",
  heroCtaArrow: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",
  heroBadges: "mt-11 flex flex-wrap items-center justify-center gap-2",
  heroBadgeGreen: "rounded-full bg-[#dfff78]/75 px-4 py-[7px] text-[11px] font-bold text-[#2a4010]",
  heroBadgePurple: "rounded-full bg-[#ddd2ff]/75 px-4 py-[7px] text-[11px] font-bold text-[#453274]",
  heroScrollCue:
    "bobble absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#8a9185]",
  heroScrollLabel: "text-[10px] font-bold uppercase tracking-widest",
  heroScrollIcon: "h-5 w-5",

  // ─── Stats band ────────────────────────────────────────────────────────────
  statsSection: "border-y border-[#dde0d8] bg-white/60 px-5 py-8 sm:px-8",
  statsInner:
    "mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14",
  statItem: "flex flex-col items-center text-center",
  statValue: "text-[32px] font-black leading-none tracking-[-0.05em] text-[#1d211b]",
  statValueGreen: "gradient-green",
  statValuePurple: "gradient-purple",
  statLabel: "mt-1 text-[11px] font-semibold text-[#8a9185]",
  statDivider: "hidden h-10 w-px bg-[#dde0d8] sm:block",

  // ─── Shared section layout ─────────────────────────────────────────────────
  sectionOuter: "px-4 py-12 sm:px-8 sm:py-24",
  sectionInner: "mx-auto max-w-[1180px]",
  sectionEyebrowRow: "flex items-center gap-3",
  sectionEyebrowIcon:
    "flex h-8 w-8 items-center justify-center rounded-[10px]",
  sectionEyebrowIconGreen: "bg-[#dfff78] text-[#29400f]",
  sectionEyebrowIconPurple: "bg-[#ddd2ff] text-[#453274]",
  sectionEyebrowText:
    "text-[11px] font-black uppercase tracking-[0.28em]",
  sectionEyebrowGreen: "text-[#3a5a1a]",
  sectionEyebrowPurple: "text-[#4a3080]",
  sectionHeading:
    "mt-4 text-[32px] font-black leading-[1.05] tracking-[-0.04em] sm:text-[44px] lg:text-[52px]",
  sectionSubtitle: "mt-4 max-w-[560px] text-[16px] leading-[1.8] text-[#687064]",

  // ─── Kurumí product section ────────────────────────────────────────────────
  kurumiSectionBg: "rounded-[24px] bg-gradient-to-br from-[#f2fbda] to-[#f9fef2] p-5 sm:rounded-[40px] sm:p-12 lg:p-16",
  kurumiLayout: "mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16",
  kurumiFeatureList: "flex flex-col gap-5",
  kurumiFeatureItem: "feature-row flex gap-4",
  kurumiFeatureIconBox:
    "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#dfff78] text-[#29400f]",
  kurumiFeatureIcon: "h-5 w-5",
  kurumiFeatureLabel: "text-[15px] font-bold text-[#2a3d1e]",
  kurumiFeatureDesc: "mt-0.5 text-[13px] leading-[1.6] text-[#687064]",
  kurumiCtaLink:
    "cta-btn group mt-8 inline-flex items-center gap-3 rounded-[16px] bg-[#1d2c16] px-7 py-[13px] text-[14px] font-bold text-white shadow-[0_12px_32px_rgba(29,44,22,0.25)]",
  kurumiCtaLinkIcon: "h-5 w-5 text-[#c6ff00]",
  kurumiCtaLinkArrow: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",

  // ─── Concursos product section ─────────────────────────────────────────────
  concursosSectionBg: "rounded-[24px] bg-gradient-to-br from-[#f1eeff] to-[#f8f5ff] p-5 sm:rounded-[40px] sm:p-12 lg:p-16",
  concursosLayout:
    "mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16",
  concursosFeatureList: "flex flex-col gap-5",
  concursosFeatureItem: "feature-row flex gap-4",
  concursosFeatureIconBox:
    "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#ddd2ff] text-[#453274]",
  concursosFeatureIcon: "h-5 w-5",
  concursosFeatureLabel: "text-[15px] font-bold text-[#2a1e4a]",
  concursosFeatureDesc: "mt-0.5 text-[13px] leading-[1.6] text-[#687064]",
  concursosCtaLink:
    "cta-btn group mt-8 inline-flex items-center gap-3 rounded-[16px] bg-[#3d2c69] px-7 py-[13px] text-[14px] font-bold text-white shadow-[0_12px_32px_rgba(61,44,105,0.25)]",
  concursosCtaLinkIcon: "h-5 w-5 text-[#a78bfa]",
  concursosCtaLinkArrow: "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",

  // ─── "Como funciona" steps ─────────────────────────────────────────────────
  stepsWrapper: "mt-10 grid gap-4 sm:grid-cols-3",
  stepCard: "rounded-[20px] p-5",
  stepCardGreen: "bg-white/70 border border-[#d8ecaa]",
  stepCardPurple: "bg-white/70 border border-[#dbd3f2]",
  stepNumber: "text-[32px] font-black leading-none tracking-[-0.05em]",
  stepNumberGreen: "text-[#c6ff00]",
  stepNumberPurple: "text-[#a78bfa]",
  stepTitle: "mt-3 text-[14px] font-bold text-[#1d211b]",
  stepDesc: "mt-1 text-[12px] leading-5 text-[#687064]",

  // ─── Mockup containers ─────────────────────────────────────────────────────
  kurumiMockupOuter:
    "relative w-full max-w-full mx-auto rounded-[22px] border border-[#d0e8a0] bg-gradient-to-br from-white to-[#f4fbdc] p-4 shadow-[0_24px_60px_rgba(29,44,22,0.14)] sm:max-w-[440px] sm:rounded-[28px] sm:p-5",
  concursosMockupOuter:
    "relative w-full max-w-full mx-auto rounded-[22px] border border-[#d4caf0] bg-gradient-to-br from-white to-[#f1eeff] p-4 shadow-[0_24px_60px_rgba(61,44,105,0.14)] sm:max-w-[440px] sm:rounded-[28px] sm:p-5",
  mockupTopBar: "mb-4 flex items-start justify-between",
  mockupGreeting: "text-[9px] font-medium text-[#687064]",
  mockupBalance: "text-[20px] font-black tracking-[-0.04em] text-[#1d211b]",
  mockupBalanceLabel: "text-[9px] text-[#687064]",
  mockupDot:
    "h-7 w-7 rounded-full bg-[#dfff78] flex items-center justify-center",
  mockupDotInner: "h-3 w-3 rounded-full bg-[#29400f]",
  mockupGrid2: "mb-3 grid grid-cols-2 gap-2",
  mockupChipGreen: "rounded-[12px] bg-[#dfff78]/60 p-3",
  mockupChipNeutral: "rounded-[12px] bg-[#f4f5ef] p-3",
  mockupChipLabel: "text-[9px] font-medium text-[#687064]",
  mockupChipGreenLabel: "text-[9px] font-medium text-[#4a6a2a]",
  mockupChipValue: "text-[16px] font-black text-[#1d211b]",
  mockupProgressTrack: "mt-1 h-1 w-full rounded-full bg-[#e0e0e0]",
  mockupProgressBarGreen: "h-1 rounded-full bg-[#c6ff00]",
  mockupInnerCard: "mb-3 rounded-[16px] bg-[#f4f5ef] p-4",
  mockupInnerCardPurple: "mb-3 rounded-[16px] bg-[#f1eeff]/80 p-4",
  mockupInnerLabel: "mb-3 text-[10px] font-bold text-[#687064]",
  mockupCatRow: "mb-2 last:mb-0",
  mockupCatHeader: "mb-1 flex justify-between",
  mockupCatName: "text-[10px] text-[#40473c]",
  mockupCatValue: "text-[10px] font-medium text-[#40473c]",
  mockupCatValuePurple: "text-[10px] font-bold text-[#7742c9]",
  mockupCatTrack: "h-1.5 w-full rounded-full bg-[#e0e5d8]",
  mockupCatTrackPurple: "h-1.5 w-full rounded-full bg-[#ded8ee]",
  mockupCatBar: "h-1.5 rounded-full bg-[#9AC300]",
  mockupCatBarPurple: "h-1.5 rounded-full bg-[#7742c9]",
  mockupTaskRow:
    "flex items-center justify-between rounded-[11px] px-3 py-2",
  mockupTaskRowDone: "bg-[#dfff78]/40",
  mockupTaskRowPending: "bg-[#f4f5ef]",
  mockupTaskCheck:
    "h-4 w-4 rounded-full border-2 flex items-center justify-center flex-shrink-0",
  mockupTaskCheckDone: "border-[#9AC300] bg-[#9AC300]",
  mockupTaskCheckPending: "border-[#c0c7b8]",
  mockupTaskCheckIcon: "h-2.5 w-2.5 text-white",
  mockupTaskLabel: "text-[10px] font-medium",
  mockupTaskLabelDone: "line-through text-[#8a9185]",
  mockupTaskLabelPending: "text-[#40473c]",
  mockupTaskReward: "text-[9px] font-bold rounded-full px-2 py-0.5",
  mockupTaskRewardDone: "bg-[#9AC300]/20 text-[#5C7F00]",
  mockupTaskRewardPending: "bg-[#e0e5d8] text-[#687064]",
  mockupTaskSpace: "space-y-1.5",

  // concursos mockup specific
  mockupJourneyBadge: "mb-1 flex items-center gap-2",
  mockupJourneyIcon:
    "h-6 w-6 rounded-[8px] bg-[#ddd2ff] flex items-center justify-center",
  mockupJourneyIconInner: "h-3 w-3 rounded-[3px] bg-[#453274]",
  mockupJourneyOrg: "text-[10px] font-bold text-[#453274]",
  mockupJourneyTitle: "text-[20px] font-black tracking-[-0.04em] text-[#1d211b]",
  mockupJourneyMeta: "text-[9px] text-[#687064]",
  mockupCapsuleCard:
    "mb-3 flex items-center gap-3 rounded-[14px] bg-[#3d2c69] p-3 text-white",
  mockupCapsuleIcon:
    "h-7 w-7 rounded-full bg-[#a78bfa]/30 flex items-center justify-center text-[13px] flex-shrink-0",
  mockupCapsuleTitle: "text-[10px] font-bold",
  mockupCapsuleSub: "text-[9px] text-white/60",
  mockupNextCard:
    "flex items-center justify-between rounded-[14px] bg-[#f4f5ef] px-3 py-2.5",
  mockupNextTitle: "text-[10px] font-bold text-[#3d2c69]",
  mockupNextSub: "text-[9px] text-[#687064]",
  mockupNextArrow:
    "h-7 w-7 rounded-full bg-[#ddd2ff] flex items-center justify-center flex-shrink-0",
  mockupNextArrowIcon: "h-3.5 w-3.5 text-[#453274]",

  // ─── Spotlight (unique features) ───────────────────────────────────────────
  spotlightSection: "px-4 py-12 sm:px-8 sm:py-20",
  spotlightInner: "mx-auto max-w-[1180px]",
  spotlightHeader: "mb-10 text-center",
  spotlightEyebrow: "text-[11px] font-black uppercase tracking-[0.28em] text-[#8a9185]",
  spotlightHeading:
    "mt-3 text-[36px] font-black tracking-[-0.04em] sm:text-[44px]",
  spotlightGrid: "grid items-stretch gap-6 sm:grid-cols-2",
  spotlightRevealWrapper: "h-full",
  spotlightCardGreen:
    "flex h-full flex-col rounded-[32px] border border-[#d8ecaa] bg-gradient-to-br from-white to-[#f2fbda] p-8 lg:p-10",
  spotlightCardPurple:
    "flex h-full flex-col rounded-[32px] border border-[#dbd3f2] bg-gradient-to-br from-white to-[#f1eeff] p-8 lg:p-10",
  spotlightCardIconGreen:
    "flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#dfff78] text-[#29400f] shadow-[0_8px_24px_rgba(198,255,0,0.3)]",
  spotlightCardIconPurple:
    "flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#ddd2ff] text-[#453274] shadow-[0_8px_24px_rgba(167,139,250,0.3)]",
  spotlightCardIcon: "h-7 w-7",
  spotlightCardTag:
    "mt-4 inline-block rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em]",
  spotlightCardTagGreen: "bg-[#dfff78]/60 text-[#3a5a1a]",
  spotlightCardTagPurple: "bg-[#ddd2ff]/60 text-[#4a3080]",
  spotlightCardTitle:
    "mt-3 text-[24px] font-black tracking-[-0.04em]",
  spotlightCardTitleGreen: "gradient-green",
  spotlightCardTitlePurple: "gradient-purple",
  spotlightCardDesc: "mt-3 text-[14px] leading-[1.75] text-[#687064]",
  spotlightList: "mt-6 space-y-2.5",
  spotlightListItem: "flex items-start gap-3",
  spotlightListDotGreen:
    "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#9AC300]",
  spotlightListDotPurple:
    "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#7742c9]",
  spotlightListText: "text-[13px] leading-[1.65] text-[#40473c]",

  // ─── Community / numbers section ──────────────────────────────────────────
  communitySection: "px-4 py-12 sm:px-8 sm:py-20",
  communityInner: "mx-auto max-w-[1180px]",
  communityHeader: "mb-12 text-center",
  communityEyebrow: "text-[11px] font-black uppercase tracking-[0.28em] text-[#8a9185]",
  communityHeading:
    "mt-3 text-[32px] font-black leading-[1.05] tracking-[-0.04em] sm:text-[44px]",
  communityGrid: "grid items-stretch gap-6 lg:grid-cols-2",
  communityRevealWrapper: "h-full",

  communityCardGreen:
    "flex h-full flex-col rounded-[28px] border border-[#d8ecaa] bg-gradient-to-br from-white to-[#f2fbda] p-8 lg:p-10",
  communityCardPurple:
    "flex h-full flex-col rounded-[28px] border border-[#dbd3f2] bg-gradient-to-br from-white to-[#f1eeff] p-8 lg:p-10",

  communityCardHeader: "flex items-center gap-3 mb-6",
  communityCardIconGreen:
    "flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#dfff78] text-[#29400f]",
  communityCardIconPurple:
    "flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#ddd2ff] text-[#453274]",
  communityCardIconSize: "h-5 w-5",
  communityCardProduct: "text-[13px] font-black uppercase tracking-[0.18em]",
  communityCardProductGreen: "text-[#3a5a1a]",
  communityCardProductPurple: "text-[#4a3080]",

  communityBigNumber:
    "text-[72px] font-black leading-none tracking-[-0.06em] sm:text-[88px]",
  communityBigNumberGreen: "gradient-green",
  communityBigNumberPurple: "gradient-purple",
  communityBigLabel:
    "mt-3 text-[16px] font-medium leading-[1.6] text-[#4a5646]",
  communityBigLabelPurple:
    "mt-3 text-[16px] font-medium leading-[1.6] text-[#47436a]",

  communityDividerGreen: "my-7 h-px bg-[#c8e88a]",
  communityDividerPurple: "my-7 h-px bg-[#c4b4f0]",

  communityBottomGroup: "mt-auto",
  communitySubgrid: "grid grid-cols-3 gap-3 mb-8",
  communitySubItem: "flex flex-col",
  communitySubValue: "text-[20px] font-black tracking-[-0.04em]",
  communitySubValueGreen: "text-[#3a5a1a]",
  communitySubValuePurple: "text-[#4a3080]",
  communitySubLabel: "mt-0.5 text-[11px] leading-4 text-[#8a9185]",

  communityCtaGreen:
    "cta-btn group inline-flex items-center gap-2 rounded-[14px] bg-[#1d2c16] px-6 py-3 text-[13px] font-bold text-white",
  communityCtaPurple:
    "cta-btn group inline-flex items-center gap-2 rounded-[14px] bg-[#3d2c69] px-6 py-3 text-[13px] font-bold text-white",
  communityCtaIcon: "h-4 w-4",
  communityCtaIconGreen: "text-[#c6ff00]",
  communityCtaIconPurple: "text-[#a78bfa]",
  communityCtaArrow:
    "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",

  // ─── Dark panel ────────────────────────────────────────────────────────────
  darkSection: "px-4 py-8 sm:px-8",
  darkInner: "mx-auto max-w-[1180px]",
  darkPanel:
    "overflow-hidden rounded-[24px] bg-[#1d2c16] p-6 text-white sm:rounded-[42px] sm:p-14 lg:p-16",
  darkGrid: "relative grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20",
  darkEyebrow: "text-[10px] font-black uppercase tracking-[0.28em] text-[#c6ff00]/65",
  darkHeading:
    "mt-3 text-[36px] font-black leading-[1.06] tracking-[-0.04em] sm:text-[46px]",
  darkHeadingAccent: "text-[#c6ff00]",
  darkSubtitle: "mt-5 text-[15px] leading-[1.85] text-white/55",
  darkList: "mt-9 space-y-[18px]",
  darkListItem: "flex items-start gap-3.5",
  darkListCheck:
    "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c6ff00] text-[#1d2c16]",
  darkListCheckIcon: "h-3 w-3",
  darkListText: "text-[14px] leading-6 text-white/72",
  darkStatsGrid: "grid grid-cols-2 content-start gap-4",
  darkStatCard: "rounded-[24px] border p-7",
  darkStatCardGreen: "bg-[#c6ff00]/10 border-[#c6ff00]/18",
  darkStatCardWhite: "bg-white/5 border-white/10",
  darkStatCardPurple: "bg-[#a78bfa]/10 border-[#a78bfa]/20",
  darkStatValue: "text-[44px] font-black leading-none tracking-[-0.04em]",
  darkStatValueGreen: "text-[#c6ff00]",
  darkStatValueWhite: "text-white",
  darkStatValuePurple: "text-[#a78bfa]",
  darkStatLabel: "mt-2 text-[12px] font-semibold leading-[1.5] text-white/45",

  // ─── Final CTA ────────────────────────────────────────────────────────────
  ctaSection: "px-4 py-16 sm:px-8 sm:py-28",
  ctaInner: "mx-auto max-w-[700px] text-center",
  ctaBrand:
    "mx-auto mb-8 flex h-[72px] w-[72px] items-center justify-center rounded-[22px] bg-[#1d2c16] text-[#c6ff00] shadow-[0_20px_50px_rgba(29,44,22,0.22)]",
  ctaBrandIcon: "h-8 w-8",
  ctaHeading:
    "text-[42px] font-black leading-[1.02] tracking-[-0.04em] sm:text-[54px]",
  ctaHeadingAccent: "gradient-green",
  ctaSubtitle: "mx-auto mt-5 max-w-[480px] text-[16px] leading-[1.8] text-[#687064]",
  ctaButtons: "mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center",
  ctaButtonGreen:
    "cta-btn group flex items-center gap-3 rounded-[18px] bg-[#1d2c16] px-9 py-[15px] text-[15px] font-bold text-white shadow-[0_14px_36px_rgba(29,44,22,0.26)]",
  ctaButtonGreenIcon: "h-5 w-5 text-[#c6ff00]",
  ctaButtonPurple:
    "cta-btn group flex items-center gap-3 rounded-[18px] border-2 border-[#3d2c69] px-9 py-[14px] text-[15px] font-bold text-[#3d2c69] transition-colors duration-300 hover:bg-[#3d2c69] hover:text-white",
  ctaButtonPurpleIcon: "h-5 w-5",
  ctaButtonArrow:
    "h-4 w-4 transition-transform duration-200 group-hover:translate-x-1",

  // ─── Footer ───────────────────────────────────────────────────────────────
  footer: "border-t border-[#dce0d7] px-5 py-8 text-center",
  footerText: "text-[12px] font-semibold text-[#8a9185]",
} as const;
