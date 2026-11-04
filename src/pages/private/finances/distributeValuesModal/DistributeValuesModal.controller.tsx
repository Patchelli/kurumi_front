import { FormEvent, useEffect, useRef, useState } from "react";
import { financialTransactionService } from "@business/service/FinancialTransaction.service";
import { parseFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";
import { notifyFinancesChanged } from "../../transactions/Transactions.controller";
import { toastMessage } from "@src/utils/toastMessage";

const OPEN_EVENT = "finances:distribute-values-modal:open";
type Key = "reserve" | "leisure" | "bonus";
type Values = Record<Key, string>;
const initial: Values = { reserve: "0.00", leisure: "0.00", bonus: "0.00" };
export const openDistributeValuesModal = () => window.dispatchEvent(new Event(OPEN_EVENT));
export const useDistributeValuesModalController = () => {
  const [isOpen, setOpen] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);
  const [balance, setBalance] = useState(0);
  const [committed, setCommitted] = useState(0);
  const [moneyBoxCommitted, setMoneyBoxCommitted] = useState(0);
  const [goalsCommitted, setGoalsCommitted] = useState(0);
  const [values, setValues] = useState<Values>(initial);
  const [error, setError] = useState("");
  const [distributionMode, setMode] = useState<"free" | "equal">("free");
  const saving = useRef(false);
  const version = useRef(0);
  useEffect(() => {
    const open = async () => {
      if (saving.current) return;
      const request = ++version.current;
      setOpen(true); setLoading(true); setError(""); setValues(initial); setBalance(0); setCommitted(0); setMoneyBoxCommitted(0); setGoalsCommitted(0); setMode("free");
      try {
        const summary = await financialTransactionService.summary();
        if (request !== version.current) return;
        const distributableBalance = Math.max(0, summary.unallocated + summary.reserve + summary.leisure + summary.bonus);
        setBalance(distributableBalance);
        setCommitted(Math.max(0, summary.netBalance - distributableBalance));
        setMoneyBoxCommitted(summary.moneyBox);
        setGoalsCommitted(summary.moneyGoalsAmount);
        setValues({ reserve: summary.reserve.toFixed(2), leisure: summary.leisure.toFixed(2), bonus: summary.bonus.toFixed(2) });
      } catch { if (request === version.current) setError("Não foi possível consultar o saldo. Feche e tente novamente."); }
      finally { if (request === version.current) setLoading(false); }
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => { ++version.current; window.removeEventListener(OPEN_EVENT, open); };
  }, []);
  const balanceCents = Math.round(balance * 100);
  const allocatedCents = Object.values(values).reduce((sum, value) => sum + Math.round(Number(value) * 100), 0);
  const isValid = balance > 0 && Object.values(values).every(value => value.trim() !== "" && Number.isFinite(Number(value)) && Number(value) >= 0
    && Math.abs(Number(value)*100 - Math.round(Number(value)*100)) < 0.000001) && allocatedCents <= balanceCents;
  const onChangeAmount = (key: Key, value: string) => {
    setMode("free");
    setValues(current => ({ ...current, [key]: parseFinancialAmountInput(value).toFixed(2) }));
  };
  const onChangePercent = (key: Key, value: string) => {
    const percent = Number(value);
    if (!Number.isFinite(percent)) return;
    onChangeAmount(key, (Math.floor(balanceCents * percent / 100) / 100).toFixed(2));
  };
  const onChangeDistributionMode = (mode: "free" | "equal") => {
    setMode(mode);
    if (mode === "equal") {
      const part = Math.floor(balanceCents / 3);
      setValues({ reserve: (part/100).toFixed(2), leisure: (part/100).toFixed(2), bonus: ((balanceCents-part*2)/100).toFixed(2) });
    }
  };
  const onClose = () => { if (!saving.current) { ++version.current; setOpen(false); } };
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving.current || isLoading || !isValid) return;
    saving.current = true; setSubmitting(true); setError("");
    try {
      const success = await financialTransactionService.distribute({ reserve: Number(values.reserve), leisure: Number(values.leisure), bonus: Number(values.bonus) });
      if (!success) throw new Error("Distribuição não salva.");
      notifyFinancesChanged(); setOpen(false); toastMessage("Distribuição salva.", "success");
    } catch { setError("Não foi possível salvar. Confira o saldo atual e os valores informados."); }
    finally { saving.current = false; setSubmitting(false); }
  };
  const labels: Record<Key, string> = { reserve: "Reserva", leisure: "Lazer", bonus: "Bônus" };
  const items = (["leisure", "reserve", "bonus"] as Key[]).map(key => ({ key, title: labels[key], amount: values[key],
    percent: balance > 0 ? Number((Number(values[key]) / balance * 100).toFixed(2)) : 0 }));
  return { isOpen, balance, items, distributionMode, onChangeAmount, onChangePercent, onChangeDistributionMode,
    onClose, onSubmit, isLoading, isSubmitting, error, isValid, committed, moneyBoxCommitted, goalsCommitted, unallocated: (balanceCents - allocatedCents)/100 };
};
