import { useTranslation } from "react-i18next";
import { userService } from "@business/service/User.service";
import { TAppLanguage } from "@src/utils/localStorageProperty";

const LANGS: { lang: TAppLanguage; label: string; shortLabel: string }[] = [
  { lang: "PtBr", label: "Portugues", shortLabel: "PT" },
  { lang: "En", label: "English", shortLabel: "EN" },
  { lang: "Es", label: "Espanol", shortLabel: "ES" },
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
    <div className="inline-flex items-center rounded-full border border-[#E6E6E0] bg-white p-1 shadow-[0_8px_24px_rgba(34,38,30,0.06)]">
      {LANGS.map((x) => {
        const active = x.lang === current;

        return (
          <button
            key={x.lang}
            type="button"
            title={x.label}
            onClick={() => changeLanguage(x.lang)}
            className={[
              "rounded-full px-3 py-2 text-[11px] font-semibold tracking-[0.08em] transition",
              active
                ? "bg-[#C6FF00] text-[#243018] shadow-[0_6px_16px_rgba(168,214,0,0.28)]"
                : "text-[#7A7A73] hover:bg-[#F5F5F1] hover:text-[#30322B]",
            ].join(" ")}
            aria-pressed={active}
            aria-label={x.label}
          >
            {x.shortLabel}
          </button>
        );
      })}
    </div>
  );
}

