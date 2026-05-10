import { useTranslation } from "react-i18next";
import { userService } from "@business/service/User.service";
import { TAppLanguage } from "@src/utils/localStorageProperty";

const LANGS: { lang: TAppLanguage; label: string; optionLabel: string }[] = [
  { lang: "PtBr", label: "Portugues", optionLabel: "🇧🇷 PT" },
  { lang: "En", label: "English", optionLabel: "🇺🇸 EN" },
  { lang: "Es", label: "Espanol", optionLabel: "🇪🇸 ES" },
];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = (i18n.language || "PtBr") as TAppLanguage;

  const changeLanguage = async (lang: TAppLanguage) => {
    await i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
    await userService.updateMyLanguage({ language: lang });
  };

  return (
    <select
      value={current}
      onChange={(event) => changeLanguage(event.target.value as TAppLanguage)}
      className="h-10 rounded-full border border-[#E6E6E0] bg-white px-3 text-[12px] font-semibold text-[#30322B] shadow-[0_8px_24px_rgba(34,38,30,0.06)] outline-none transition hover:bg-[#F5F5F1] focus:border-[#C6FF00]"
      aria-label="Selecionar idioma"
    >
      {LANGS.map((x) => (
        <option key={x.lang} value={x.lang} title={x.label}>
          {x.optionLabel}
        </option>
      ))}
    </select>
  );
}

