import { FormEvent } from "react";
import { TCreateTaskForm } from "../Tasks.types";

export type TCreateTaskModalProps = {
  onCreate: (data: TCreateTaskForm) => void;
};

export type TCreateTaskModalViewProps = {
  form: TCreateTaskForm;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onFieldChange: <TKey extends keyof TCreateTaskForm>(
    key: TKey,
    value: TCreateTaskForm[TKey]
  ) => void;
};
