export const publicIndexTokens = {
  // ─── Page ─────────────────────────────────────────────────────────────────
  page: "min-h-screen overflow-x-hidden bg-[#f4f5ef] text-[#1d211b]",

  // ─── Hero ─────────────────────────────────────────────────────────────────
  heroSection:
    "relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24",
  heroBlobGreen:
    "blob-a pointer-events-none absolute -left-40 -top-20 h-[520px] w-[520px] rounded-full bg-[#c6ff00]/22 blur-3xl",
  heroBlobPurple:
    "blob-b pointer-events-none absolute -right-48 top-1/3 h-[640px] w-[640px] rounded-full bg-[#a78bfa]/16 blur-3xl",
  heroBlobGreenSoft:
    "blob-c pointer-events-none absolute -bottom-20 left-1/3 h-[420px] w-[420px] rounded-full bg-[#c6ff00]/10 blur-3xl",
  heroBlobWhite:
    "pointer-events-none absolute right-1/4 top-1/4 h-[220px] w-[220px] rounded-full bg-white/55 blur-2xl",
  heroInner: "relative z-10 mx-auto max-w-[840px] text-center",

  heroBrand:
    "mx-auto mb-9 flex h-[76px] w-[76px] items-center justify-center rounded-[24px] bg-[#1d2c16] text-[#c6ff00] shadow-[0_24px_60px_rgba(29,44,22,0.32)]",
  heroBrandIcon: "h-9 w-9",
  heroEyebrow:
    "text-[11px] font-black uppercase tracking-[0.32em] text-[#68705e]",
  heroHeading:
    "mt-4 text-[54px] font-black leading-[0.95] tracking-[-0.055em] sm:text-[76px] lg:text-[92px]",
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

  // ─── Products section ──────────────────────────────────────────────────────
  productsSection: "px-5 py-28 sm:px-8",
  productsInner: "mx-auto max-w-[1180px]",
  productsHeader: "mx-auto max-w-[620px] text-center",
  productsEyebrow: "text-[11px] font-black uppercase tracking-[0.28em] text-[#8a9185]",
  productsHeadingBreak: "hidden sm:block",
  productsHeading:
    "mt-3 text-[40px] font-black leading-[1.03] tracking-[-0.04em] sm:text-[52px]",
  productsSubtitle: "mt-5 text-[16px] leading-[1.8] text-[#687064]",
  productsSubtitleStrong: "font-semibold text-[#40473c]",
  productsGrid: "mt-16 grid gap-8 lg:grid-cols-2",

  // ─── Kurumí card ──────────────────────────────────────────────────────────
  kurumiCard:
    "card-lift group w-full rounded-[34px] border border-[#d8ecaa] bg-gradient-to-br from-white to-[#f2fbda] p-9 text-left shadow-[0_26px_72px_rgba(42,52,35,0.10)] lg:p-11",
  kurumiIconBox:
    "flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#dfff78] text-[#29400f] shadow-[0_8px_26px_rgba(198,255,0,0.32)]",
  kurumiEyebrow:
    "rounded-full border border-[#b8d46a]/40 bg-[#dfff78]/55 px-4 py-[7px] text-[10px] font-black uppercase tracking-[0.2em] text-[#3a5a1a]",
  kurumiTitle: "gradient-green mt-7 text-[46px] font-black leading-none tracking-[-0.05em]",
  kurumiDescription: "mt-3 text-[15px] leading-[1.78] text-[#4a5646]",
  kurumiFeatureIcon:
    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#dfff78] text-[#29400f]",
  kurumiFeatureLabel: "text-[13px] font-bold text-[#2a3d1e]",
  kurumiIdealBox: "mt-9 rounded-[18px] bg-[#1d2c16]/[0.06] px-5 py-4",
  kurumiIdealEyebrow: "text-[10px] font-black uppercase tracking-[0.22em] text-[#4a6a2a]",
  kurumiIdealText: "mt-1.5 text-[13px] leading-6 text-[#4a5646]",
  kurumiCtaBar:
    "mt-7 flex items-center justify-between rounded-[18px] bg-[#1d2c16] px-6 py-[15px] text-white shadow-[0_14px_32px_rgba(29,44,22,0.26)] transition-all duration-300 group-hover:shadow-[0_20px_44px_rgba(29,44,22,0.38)]",
  kurumiCtaLabel: "text-[14px] font-extrabold",
  kurumiCardIcon: "h-8 w-8",

  // ─── Concursos card ───────────────────────────────────────────────────────
  concursosCard:
    "card-lift group block rounded-[34px] border border-[#dbd3f2] bg-gradient-to-br from-white to-[#f1eeff] p-9 shadow-[0_26px_72px_rgba(61,44,105,0.10)] lg:p-11",
  concursosIconBox:
    "flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#ddd2ff] text-[#453274] shadow-[0_8px_26px_rgba(167,139,250,0.32)]",
  concursosEyebrow:
    "rounded-full border border-[#b4a0e8]/40 bg-[#ddd2ff]/55 px-4 py-[7px] text-[10px] font-black uppercase tracking-[0.2em] text-[#4a3080]",
  concursosTitle:
    "gradient-purple mt-7 text-[38px] font-black leading-none tracking-[-0.05em] sm:text-[42px]",
  concursosDescription: "mt-3 text-[15px] leading-[1.78] text-[#47436a]",
  concursosFeatureIcon:
    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#ddd2ff] text-[#453274]",
  concursosFeatureLabel: "text-[13px] font-bold text-[#2a1e4a]",
  concursosIdealBox: "mt-9 rounded-[18px] bg-[#3d2c69]/[0.06] px-5 py-4",
  concursosIdealEyebrow: "text-[10px] font-black uppercase tracking-[0.22em] text-[#5a3fa0]",
  concursosIdealText: "mt-1.5 text-[13px] leading-6 text-[#47436a]",
  concursosCtaBar:
    "mt-7 flex items-center justify-between rounded-[18px] bg-[#3d2c69] px-6 py-[15px] text-white shadow-[0_14px_32px_rgba(61,44,105,0.26)] transition-all duration-300 group-hover:shadow-[0_20px_44px_rgba(61,44,105,0.38)]",
  concursosCtaLabel: "text-[14px] font-extrabold",
  concursosCardIcon: "h-8 w-8",

  // ─── Shared card parts ────────────────────────────────────────────────────
  cardHeaderRow: "flex items-start justify-between gap-3",
  cardFeatureGrid: "mt-8 grid grid-cols-1 gap-[14px] sm:grid-cols-2",
  cardFeatureRow: "feature-row flex gap-3",
  cardFeatureIcon: "h-[15px] w-[15px]",
  cardFeatureDesc: "mt-0.5 text-[12px] leading-5 text-[#687064]",
  cardCtaArrow:
    "h-5 w-5 transition-transform duration-200 group-hover:translate-x-1.5",

  // ─── Dark section ─────────────────────────────────────────────────────────
  darkSection: "px-5 py-8 sm:px-8",
  darkInner: "mx-auto max-w-[1180px]",
  darkPanel:
    "overflow-hidden rounded-[42px] bg-[#1d2c16] p-10 text-white sm:p-14 lg:p-16",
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
  ctaSection: "px-5 py-28 sm:px-8",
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
