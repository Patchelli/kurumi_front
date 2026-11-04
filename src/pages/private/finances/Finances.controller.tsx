import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FINANCES_CHANGED_EVENT, useTransactionsController } from "../transactions/Transactions.controller";
import { financialTransactionService } from "@business/service/FinancialTransaction.service";
import { TFinancialSummaryResponse } from "@business/dto/response/financialTransaction.response";
import { formatFinancialCurrency } from "@business/mappers/financialTransaction.mapper";
import { parseFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";
import { notifyTimeBalanceChanged } from "@business/service/TimeBalance.service";
import { notifyFinancesChanged } from "../transactions/Transactions.controller";
import { toastMessage } from "@src/utils/toastMessage";

export type TFinanceCategory = { id: string; name: string; amountFormatted: string; percentLabel: string; color: string; kind: "income" | "expense" };
export const useFinancesController = () => {
  const transactions = useTransactionsController();
  const [summary, setSummary] = useState<TFinancialSummaryResponse>();
  const [loadingSummary, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isMoneyBoxModalOpen, setMoneyBoxModalOpen] = useState(false);
  const [moneyBoxAmount, setMoneyBoxAmount] = useState("");
  const [moneyBoxSource, setMoneyBoxSource] = useState<"leisure" | "bonus" | "goalRedemption">("leisure");
  const [moneyBoxDestination, setMoneyBoxDestination] = useState<"leisure" | "reserve" | "bonus" | "unallocated">("reserve");
  const [isMovingMoneyBox, setMovingMoneyBox] = useState(false);
  const [moneyBoxError, setMoneyBoxError] = useState("");
  const [moneyBoxSources, setMoneyBoxSources] = useState<Record<"leisure" | "bonus" | "goalRedemption", number>>({ leisure: 0, bonus: 0, goalRedemption: 0 });
  const version = useRef(0);
  const refreshSummary = useCallback(async () => {
    const request = ++version.current;
    setLoading(true); setError("");
    try {
      const result = await financialTransactionService.summary();
      if (request === version.current) setSummary(result);
    } catch { if (request === version.current) { setSummary(undefined); setError("Não foi possível carregar o resumo financeiro."); } }
    finally { if (request === version.current) setLoading(false); }
  }, []);
  useEffect(() => {
    void refreshSummary();
    const changed = () => { void refreshSummary(); };
    window.addEventListener(FINANCES_CHANGED_EVENT, changed);
    return () => { ++version.current; window.removeEventListener(FINANCES_CHANGED_EVENT, changed); };
  }, [refreshSummary]);
  const categories = useMemo<TFinanceCategory[]>(() => {
    const totals = new Map<string, number>();
    for (const record of transactions.records) {
      if (record.kind === "expense") totals.set(record.category, (totals.get(record.category) ?? 0) + record.amount);
    }
    const total = [...totals.values()].reduce((sum, value) => sum + value, 0);
    const colors = ["#7CB342", "#42A5F5", "#F4B400", "#FF7043", "#4CAF50"];
    return [...totals.entries()].sort((a, b) => b[1] - a[1]).map(([name, value], index) => ({
      id: `expense-${name}`, name, amountFormatted: formatFinancialCurrency(value),
      percentLabel: `${total > 0 ? (value / total * 100).toFixed(1) : 0}% das despesas`, color: colors[index % colors.length], kind: "expense"
    }));
  }, [transactions.records]);
  const incomeCategories = useMemo<TFinanceCategory[]>(() => {
    const totals = new Map<string, number>();
    for (const record of transactions.records) {
      if (record.kind === "income") totals.set(record.category, (totals.get(record.category) ?? 0) + record.amount);
    }
    const total = [...totals.values()].reduce((sum, value) => sum + value, 0);
    const colors = ["#4CAF50", "#7CB342", "#26A69A", "#42A5F5", "#F4B400"];
    return [...totals.entries()].sort((a, b) => b[1] - a[1]).map(([name, value], index) => ({
      id: `income-${name}`, name, amountFormatted: formatFinancialCurrency(value),
      percentLabel: `${total > 0 ? (value / total * 100).toFixed(1) : 0}% das receitas`, color: colors[index % colors.length], kind: "income"
    }));
  }, [transactions.records]);
  const openMoneyBoxModal = async () => {
    setMoneyBoxAmount(""); setMoneyBoxSource("leisure"); setMoneyBoxDestination("reserve"); setMoneyBoxError(""); setMoneyBoxModalOpen(true);
    try {
      const sources = await financialTransactionService.moneyBoxSources();
      setMoneyBoxSources({ leisure: sources.find(x => x.source === "leisure")?.amount ?? 0, bonus: sources.find(x => x.source === "bonus")?.amount ?? 0, goalRedemption: sources.find(x => x.source === "goalRedemption")?.amount ?? 0 });
    } catch { setMoneyBoxError("Não foi possível carregar as origens da Caixinha."); }
  };
  const moveMoneyBox = async () => {
    const amount = parseFinancialAmountInput(moneyBoxAmount);
    if (amount <= 0) { setMoneyBoxError("Informe um valor para movimentar."); return; }
    setMovingMoneyBox(true); setMoneyBoxError("");
    try {
      const success = await financialTransactionService.moveMoneyBox({ amount, source: moneyBoxSource, destination: moneyBoxDestination });
      if (!success) throw new Error();
      setMoneyBoxModalOpen(false); notifyFinancesChanged(); notifyTimeBalanceChanged();
      toastMessage("Saldo da Caixinha movimentado.", "success");
    } catch { setMoneyBoxError("O valor não está disponível na origem selecionada da Caixinha."); }
    finally { setMovingMoneyBox(false); }
  };
  return { isLoading: loadingSummary || transactions.isLoading, summary, categories: [...categories, ...incomeCategories], transactions, error, refreshSummary,
    isMoneyBoxModalOpen, setMoneyBoxModalOpen, openMoneyBoxModal, moneyBoxAmount, setMoneyBoxAmount, moneyBoxSource, setMoneyBoxSource, moneyBoxDestination, setMoneyBoxDestination, isMovingMoneyBox, moneyBoxError, moveMoneyBox, moneyBoxSources };
};
