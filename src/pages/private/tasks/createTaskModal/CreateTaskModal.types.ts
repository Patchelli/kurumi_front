import { FormEvent } from "react";
import { TCreateTaskForm, TPartnerResponse, TTaskItem } from "../Tasks.types";

export type TCreateTaskModalProps = {
  onCreate: (data: TCreateTaskForm) => Promise<void>;
  onUpdate: (task: TTaskItem, data: TCreateTaskForm) => Promise<void>;
  loadPartners: () => Promise<TPartnerResponse[]>;
};

export type TCreateTaskModalViewProps = {
  form: TCreateTaskForm;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onFieldChange: <TKey extends keyof TCreateTaskForm>(
    key: TKey,
    value: TCreateTaskForm[TKey]
  ) => void;
  partners: TPartnerResponse[];
  isSubmitting: boolean;
  error: string;
  isEditing: boolean;
};
