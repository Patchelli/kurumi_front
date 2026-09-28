import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FINANCES_CHANGED_EVENT, useTransactionsController } from "../transactions/Transactions.controller";
import { financialTransactionService } from "@business/service/FinancialTransaction.service";
import { TFinancialSummaryResponse } from "@business/dto/response/financialTransaction.response";
import { formatFinancialCurrency } from "@business/mappers/financialTransaction.mapper";

export type TFinanceCategory = { id: string; name: string; amountFormatted: string; percentLabel: string; color: string };
export const useFinancesController = () => {
  const transactions = useTransactionsController();
  const [summary, setSummary] = useState<TFinancialSummaryResponse>();
  const [loadingSummary, setLoading] = useState(true);
  const [error, setError] = useState("");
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
      id: name, name, amountFormatted: formatFinancialCurrency(value),
      percentLabel: `${total > 0 ? (value / total * 100).toFixed(1) : 0}% do total`, color: colors[index % colors.length]
    }));
  }, [transactions.records]);
  return { isLoading: loadingSummary || transactions.isLoading, summary, categories, transactions, error, refreshSummary };
};
