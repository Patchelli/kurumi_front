import { FormEvent } from "react";
import { TCreateGoalForm } from "../Goals.controller";

export type TCreateGoalModalProps = {
  onCreate: (data: TCreateGoalForm) => void;
};

export type TCreateGoalModalViewProps = {
  form: TCreateGoalForm;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onFieldChange: <TKey extends keyof TCreateGoalForm>(
    key: TKey,
    value: TCreateGoalForm[TKey]
  ) => void;
};
