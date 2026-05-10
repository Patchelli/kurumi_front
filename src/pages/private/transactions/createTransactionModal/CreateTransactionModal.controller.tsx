import { FormEvent, useEffect, useState } from "react";
import { TCreateTransactionForm } from "../Transactions.controller";
import { TCreateTransactionModalProps } from "./CreateTransactionModal.types";

const CREATE_TRANSACTION_MODAL_OPEN_EVENT =
  "transactions:create-transaction-modal:open";

const emptyTransactionForm: TCreateTransactionForm = {
  title: "",
  description: "",
  amount: "",
  date: "",
  status: "paid",
  kind: "expense",
  category: "Alimentacao",
  recurring: false,
};

export const openCreateTransactionModal = () => {
  window.dispatchEvent(new Event(CREATE_TRANSACTION_MODAL_OPEN_EVENT));
};

export const useCreateTransactionModalController = ({
  onCreate,
}: TCreateTransactionModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] =
    useState<TCreateTransactionForm>(emptyTransactionForm);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener(CREATE_TRANSACTION_MODAL_OPEN_EVENT, handleOpen);
    return () =>
      window.removeEventListener(CREATE_TRANSACTION_MODAL_OPEN_EVENT, handleOpen);
  }, []);

  const onFieldChange = <TKey extends keyof TCreateTransactionForm>(
    key: TKey,
    value: TCreateTransactionForm[TKey]
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));
  };

  const onClose = () => {
    setForm(emptyTransactionForm);
    setIsOpen(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.title.trim() || !form.amount.trim()) return;

    onCreate(form);
    onClose();
  };

  return {
    isOpen,
    form,
    onClose,
    onSubmit,
    onFieldChange,
  };
};
