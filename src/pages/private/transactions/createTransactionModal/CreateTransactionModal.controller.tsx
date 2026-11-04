import { FormEvent, useEffect, useRef, useState } from "react";
import { TCreateTransactionForm, TRANSACTION_MODAL_EVENT } from "../Transactions.controller";
import { TCreateTransactionModalProps } from "./CreateTransactionModal.types";
import { TFinancialTransactionResponse } from "@business/dto/response/financialTransaction.response";
import { financialTransactionMapper, parseFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";

const emptyForm = (): TCreateTransactionForm => {
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return { title: "", description: "", amount: "", date, status: "paid", kind: "expense", category: "", recurring: false, useMoneyBox: false };
};
export const openCreateTransactionModal = () => window.dispatchEvent(new Event(TRANSACTION_MODAL_EVENT));
export const useCreateTransactionModalController = ({ onCreate }: TCreateTransactionModalProps) => {
  const [isOpen, setOpen] = useState(false);
  const [form, setForm] = useState<TCreateTransactionForm>(emptyForm);
  const [editingId, setEditingId] = useState<number>();
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const saving = useRef(false);
  useEffect(() => {
    const open = (event: Event) => {
      if (saving.current) return;
      const item = (event as CustomEvent<TFinancialTransactionResponse>).detail;
      setEditingId(item?.id);
      setForm(item ? financialTransactionMapper.toForm(item) : emptyForm());
      setError(""); setOpen(true);
    };
    window.addEventListener(TRANSACTION_MODAL_EVENT, open);
    return () => window.removeEventListener(TRANSACTION_MODAL_EVENT, open);
  }, []);
  const onFieldChange = <K extends keyof TCreateTransactionForm>(key: K, value: TCreateTransactionForm[K]) =>
    setForm(current => {
      const next = { ...current, [key]: value } as TCreateTransactionForm;
      if (next.kind !== "expense" || next.status !== "paid" || next.recurring) next.useMoneyBox = false;
      return next;
    });
  const onClose = () => { if (!saving.current) setOpen(false); };
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving.current) return;
    if (!form.title.trim() || !form.category.trim() || !form.date || parseFinancialAmountInput(form.amount) <= 0) {
      setError("Preencha título, categoria, data e um valor maior que zero."); return;
    }
    saving.current = true; setSubmitting(true); setError("");
    try { await onCreate(form, editingId); setOpen(false); }
    catch { setError("Não foi possível salvar. Confira os dados e tente novamente."); }
    finally { saving.current = false; setSubmitting(false); }
  };
  return { isOpen, form, onClose, onSubmit, onFieldChange, isSubmitting, error, isEditing: editingId !== undefined };
};
