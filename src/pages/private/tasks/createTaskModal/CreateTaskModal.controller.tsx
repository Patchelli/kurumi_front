import { FormEvent, useEffect, useState } from "react";
import { TCreateTaskForm } from "../Tasks.types";
import { TCreateTaskModalProps } from "./CreateTaskModal.types";

const CREATE_TASK_MODAL_OPEN_EVENT = "tasks:create-task-modal:open";

const emptyTaskForm: TCreateTaskForm = {
  title: "",
  rewardLabel: "",
  durationLabel: "",
  priority: "medium",
  frequency: "daily",
};

export const openCreateTaskModal = () => {
  window.dispatchEvent(new Event(CREATE_TASK_MODAL_OPEN_EVENT));
};

export const useCreateTaskModalController = ({ onCreate }: TCreateTaskModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<TCreateTaskForm>(emptyTaskForm);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener(CREATE_TASK_MODAL_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(CREATE_TASK_MODAL_OPEN_EVENT, handleOpen);
  }, []);

  const onFieldChange = <TKey extends keyof TCreateTaskForm>(
    key: TKey,
    value: TCreateTaskForm[TKey]
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [key]: value,
    }));
  };

  const onClose = () => {
    setForm(emptyTaskForm);
    setIsOpen(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    if (!title) return;

    onCreate({
      ...form,
      title,
      rewardLabel: form.rewardLabel.trim() || "R$ 0,00",
      durationLabel: form.durationLabel.trim(),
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
