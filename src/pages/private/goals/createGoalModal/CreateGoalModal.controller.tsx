import { FormEvent, useEffect, useState } from "react";
import { TCreateGoalForm } from "../Goals.controller";
import { TCreateGoalModalProps } from "./CreateGoalModal.types";

const CREATE_GOAL_MODAL_OPEN_EVENT = "goals:create-goal-modal:open";

const emptyGoalForm: TCreateGoalForm = {
  title: "",
  category: "financial",
  currentValue: "",
  targetValue: "",
  description: "",
};

export const openCreateGoalModal = () => {
  window.dispatchEvent(new Event(CREATE_GOAL_MODAL_OPEN_EVENT));
};

export const useCreateGoalModalController = ({ onCreate }: TCreateGoalModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<TCreateGoalForm>(emptyGoalForm);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener(CREATE_GOAL_MODAL_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(CREATE_GOAL_MODAL_OPEN_EVENT, handleOpen);
  }, []);

  const onFieldChange = <TKey extends keyof TCreateGoalForm>(
    key: TKey,
    value: TCreateGoalForm[TKey]
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));
  };

  const onClose = () => {
    setForm(emptyGoalForm);
    setIsOpen(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    if (!title) return;

    onCreate({
      ...form,
      title,
    });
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
