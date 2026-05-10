import { FormEvent } from "react";
import { TCompleteTaskForm, TTaskItem } from "../Tasks.types";

export type TCompleteTaskModalProps = {
  onComplete: (data: TCompleteTaskForm) => void;
};

export type TCompleteTaskModalViewProps = {
  task: TTaskItem;
  form: TCompleteTaskForm;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onFieldChange: <TKey extends keyof TCompleteTaskForm>(
    key: TKey,
    value: TCompleteTaskForm[TKey]
  ) => void;
};
