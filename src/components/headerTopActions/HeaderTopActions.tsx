import { useTheme } from "@src/hooks/useTheme";
import { FiClock, FiCreditCard, FiMoon, FiSun } from "react-icons/fi";
import LanguageSwitcher from "../languageSwitcher/language-switcher";

type THeaderTopActionsProps = {
  moneyLabel?: string;
  timeLabel?: string;
};

export const DEFAULT_HEADER_MONEY_LABEL = "R$ 5,00";
export const DEFAULT_HEADER_TIME_LABEL = "120 min";

export default function HeaderTopActions({
  moneyLabel = DEFAULT_HEADER_MONEY_LABEL,
  timeLabel = DEFAULT_HEADER_TIME_LABEL,
}: THeaderTopActionsProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex w-full flex-wrap items-center justify-end gap-3 sm:w-auto">
      <LanguageSwitcher />

      <button
        type="button"
        onClick={toggleTheme}
        className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] text-[13px] text-[var(--md-sys-color-on-surface)] shadow-[0_8px_24px_rgba(34,38,30,0.06)] hover:bg-[var(--md-sys-color-surface-container-high)]"
        aria-label="Alternar tema"
        title="Alternar tema"
      >
        {theme === "dark" ? <FiSun /> : <FiMoon />}
      </button>

      <div className="inline-flex h-[30px] items-center gap-2 rounded-full border border-[#9AC300] bg-[color-mix(in_srgb,#C6FF00_10%,white)] px-3 text-[11px] font-medium whitespace-nowrap text-[#3A3A3A]">
        <span className="inline-flex items-center gap-1.5" title="Dinheiro">
          <FiCreditCard className="text-[13px]" />
          <span className="font-medium">{moneyLabel}</span>
        </span>

        <span className="text-[#9A9A9A]">|</span>

        <span className="inline-flex items-center gap-1.5" title="Tempo">
          <FiClock className="text-[13px]" />
          <span className="font-medium">{timeLabel}</span>
        </span>
      </div>
    </div>
  );
}
