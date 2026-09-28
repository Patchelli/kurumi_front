import { FormEvent } from "react";
import { TCreateTransactionForm } from "../Transactions.controller";

export type TCreateTransactionModalProps = {
  onCreate: (data: TCreateTransactionForm, id?: number) => Promise<void>;
};

export type TCreateTransactionModalViewProps = {
  form: TCreateTransactionForm;
  isSubmitting: boolean;
  isEditing: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onFieldChange: <TKey extends keyof TCreateTransactionForm>(
    key: TKey,
    value: TCreateTransactionForm[TKey]
  ) => void;
};
