import { useTheme } from "@src/hooks/useTheme";
import { logoutMethod } from "@src/utils/logoutMethod";
import { TIME_BALANCE_CHANGED_EVENT, timeBalanceService } from "@business/service/TimeBalance.service";
import { useCallback, useEffect, useState } from "react";
import { FiClock, FiCreditCard, FiLogOut, FiMoon, FiPause, FiPlay, FiSun } from "react-icons/fi";
import LanguageSwitcher from "../languageSwitcher/language-switcher";

type THeaderTopActionsProps = {
  moneyLabel?: string;
  timeLabel?: string;
};

export default function HeaderTopActions({
  moneyLabel,
  timeLabel,
}: THeaderTopActionsProps) {
  const { theme, toggleTheme } = useTheme();
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [moneyBalance, setMoneyBalance] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const loadBalance = useCallback(() => {
    return timeBalanceService.get()
      .then((balance) => {
        setMoneyBalance(balance.moneyBox);
        setRemainingSeconds(balance.remainingSeconds);
        setIsRunning(balance.isRunning);
      })
      .catch(() => {
        setMoneyBalance(null);
        setRemainingSeconds(null);
      });
  }, []);

  useEffect(() => {
    void loadBalance();
    const refresh = () => { void loadBalance(); };
    window.addEventListener(TIME_BALANCE_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(TIME_BALANCE_CHANGED_EVENT, refresh);
  }, [loadBalance]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current === null || current <= 1) {
          setIsRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const toggleTimeConsumption = async () => {
    try {
      const balance = isRunning
        ? await timeBalanceService.pause()
        : await timeBalanceService.start();
      setMoneyBalance(balance.moneyBox);
      setRemainingSeconds(balance.remainingSeconds);
      setIsRunning(balance.isRunning);
    } catch {
      setIsRunning(false);
    }
  };

  const timeBalanceLabel = remainingSeconds === null
    ? (timeLabel ?? "—")
    : remainingSeconds % 60 === 0
      ? `${remainingSeconds / 60} min`
      : `${Math.floor(remainingSeconds / 60)}:${(remainingSeconds % 60).toString().padStart(2, "0")}`;
  const moneyBalanceLabel = moneyBalance === null
    ? (moneyLabel ?? "—")
    : new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(moneyBalance);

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

      <button
        type="button"
        onClick={logoutMethod}
        className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] text-[13px] text-[var(--md-sys-color-on-surface)] shadow-[0_8px_24px_rgba(34,38,30,0.06)] hover:bg-[var(--md-sys-color-surface-container-high)]"
        aria-label="Sair"
        title="Sair"
      >
        <FiLogOut />
      </button>

      <div className="inline-flex h-[30px] items-center gap-2 rounded-full border border-[#9AC300] bg-[color-mix(in_srgb,#C6FF00_10%,white)] px-3 text-[11px] font-medium whitespace-nowrap text-[#3A3A3A]">
        <span className="inline-flex items-center gap-1.5" title="Dinheiro">
          <FiCreditCard className="text-[13px]" />
          <span className="font-medium">{moneyBalanceLabel}</span>
        </span>

        <span className="text-[#9A9A9A]">|</span>

        <span className="inline-flex items-center gap-1.5" title="Tempo">
          <FiClock className="text-[13px]" />
          <span className="font-medium">{timeBalanceLabel}</span>
          <button
            type="button"
            onClick={() => void toggleTimeConsumption()}
            disabled={remainingSeconds === null || remainingSeconds === 0}
            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#9AC300] text-[11px] text-white hover:bg-[#7d9d00] disabled:cursor-not-allowed disabled:bg-[#b9b9b9]"
            aria-label={isRunning ? "Pausar consumo de tempo" : "Iniciar consumo de tempo"}
            title={isRunning ? "Pausar" : "Consumir tempo"}
          >
            {isRunning ? <FiPause /> : <FiPlay className="ml-px" />}
          </button>
        </span>
      </div>
    </div>
  );
}
