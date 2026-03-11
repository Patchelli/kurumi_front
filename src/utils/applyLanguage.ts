import i18n from "i18next";

export type TAppLanguage = "PtBr" | "En" | "Es";

export async function applyLanguage(lang: TAppLanguage): Promise<void> {
  await i18n.changeLanguage(lang);
  localStorage.setItem("i18nextLng", lang);
}
