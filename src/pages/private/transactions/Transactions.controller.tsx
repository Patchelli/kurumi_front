import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { financialTransactionService } from "@business/service/FinancialTransaction.service";
import { financialTransactionMapper } from "@business/mappers/financialTransaction.mapper";
import { notifyTimeBalanceChanged } from "@business/service/TimeBalance.service";
import { TFinancialKind, TFinancialStatus } from "@business/dto/request/financialTransaction.request";
import { TFinancialTransactionResponse } from "@business/dto/response/financialTransaction.response";
import { toastMessage } from "@src/utils/toastMessage";

export type TTransactionsRange = "today" | "week" | "month";
export type TTransactionStatus = "all" | TFinancialStatus;
export type TTransactionKind = TFinancialKind;
export type TCreateTransactionStatus = TFinancialStatus;
export type TTransactionItem = {
  id: string; title: string; description: string; dateLabel: string;
  status: TFinancialStatus; recurring: boolean; kind: TFinancialKind;
  amount: number; amountFormatted: string; category: string; useMoneyBox: boolean; moneyBoxAmount: number;
};
export type TCreateTransactionForm = {
  title: string; description: string; amount: string; date: string;
  status: TFinancialStatus; kind: TFinancialKind; category: string; recurring: boolean; useMoneyBox: boolean;
};
export const FINANCES_CHANGED_EVENT = "finances:changed";
export const TRANSACTION_MODAL_EVENT = "transactions:create-transaction-modal:open";
export const notifyFinancesChanged = () => window.dispatchEvent(new Event(FINANCES_CHANGED_EVENT));

export const useTransactionsController = () => {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<TTransactionStatus>("all");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [records, setRecords] = useState<TFinancialTransactionResponse[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDeleting, setDeleting] = useState(false);
  const deleting = useRef(false);
  const requestVersion = useRef(0);
  const refresh = useCallback(async () => {
    const version = ++requestVersion.current;
    setLoading(true);
    setError("");
    try {
      const result = await financialTransactionService.findAll();
      if (version === requestVersion.current) setRecords(result);
    } catch {
      if (version === requestVersion.current) setError("Não foi possível carregar as transações.");
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, []);
  useEffect(() => {
    void refresh();
    const onChange = () => { void refresh(); };
    window.addEventListener(FINANCES_CHANGED_EVENT, onChange);
    return () => { ++requestVersion.current; window.removeEventListener(FINANCES_CHANGED_EVENT, onChange); };
  }, [refresh]);
  const categories = useMemo(() => [...new Set(records.map(x => x.category))].sort(), [records]);
  const transactions = useMemo(() => records
    .filter(x => (selectedStatus === "all" || x.status === selectedStatus)
      && (!selectedCategory || x.category === selectedCategory))
    .map(financialTransactionMapper.toItem)
    .filter(x => `${x.title} ${x.description} ${x.category} ${x.dateLabel}`.toLocaleLowerCase("pt-BR")
      .includes(search.toLocaleLowerCase("pt-BR")))
    .sort((a, b) => Number(b.id) - Number(a.id)), [records, search, selectedStatus, selectedCategory]);
  const onCreateTransaction = async (form: TCreateTransactionForm, id?: number) => {
    const request = financialTransactionMapper.toRequest(form);
    const result = id === undefined ? await financialTransactionService.register(request)
      : await financialTransactionService.update(id, request);
    if (result <= 0) throw new Error("A transação não foi salva.");
    notifyFinancesChanged();
    notifyTimeBalanceChanged();
    toastMessage("Transação salva.", "success");
  };
  const onEdit = (item: TTransactionItem) => {
    const record = records.find(x => String(x.id) === item.id);
    if (record) window.dispatchEvent(new CustomEvent(TRANSACTION_MODAL_EVENT, { detail: record }));
  };
  const onDelete = async (item: TTransactionItem) => {
    if (deleting.current) return;
    const message = item.recurring
      ? "Interromper esta recorrência? Os lançamentos já registrados serão mantidos."
      : `Excluir a transação “${item.title}”?`;
    if (!window.confirm(message)) return;
    deleting.current = true; setDeleting(true);
    try {
      const result = await financialTransactionService.remove(Number(item.id));
      if (result <= 0) throw new Error("Operação não concluída.");
      notifyFinancesChanged();
      notifyTimeBalanceChanged();
      toastMessage(item.recurring ? "Recorrência interrompida." : "Transação excluída.", "success");
    } catch { setError("Não foi possível concluir a operação. Atualize a lista e tente novamente."); }
    finally { deleting.current = false; setDeleting(false); }
  };
  return { search, setSearch, selectedStatus, setSelectedStatus, selectedCategory, setSelectedCategory,
    categories, transactions, records, isLoading, error, refresh, onCreateTransaction, onEdit, onDelete, isDeleting };
};
