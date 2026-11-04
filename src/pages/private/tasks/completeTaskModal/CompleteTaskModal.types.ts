import { FormEvent } from "react";
import { TCompleteTaskForm, TTaskItem } from "../Tasks.types";
import { TGoalResponse } from "@business/dto/response/goal.response";

export type TCompleteTaskModalProps = {
  onComplete: (data: TCompleteTaskForm) => Promise<void>;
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
  isSubmitting: boolean;
  error: string;
  goals: TGoalResponse[];
};
