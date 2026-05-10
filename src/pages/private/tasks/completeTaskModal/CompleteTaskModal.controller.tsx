import { FormEvent, useEffect, useState } from "react";
import { TCompleteTaskForm, TTaskItem } from "../Tasks.types";
import { TCompleteTaskModalProps } from "./CompleteTaskModal.types";

const COMPLETE_TASK_MODAL_OPEN_EVENT = "tasks:complete-task-modal:open";

const getInitialForm = (task: TTaskItem): TCompleteTaskForm => ({
  taskId: task.id,
  rewardLabel: task.rewardLabel,
  durationLabel: task.durationLabel,
  note: "",
  selectedRewardType: "money",
});

export const openCompleteTaskModal = (task: TTaskItem) => {
  window.dispatchEvent(
    new CustomEvent<TTaskItem>(COMPLETE_TASK_MODAL_OPEN_EVENT, {
      detail: task,
    })
  );
};

export const useCompleteTaskModalController = ({ onComplete }: TCompleteTaskModalProps) => {
  const [task, setTask] = useState<TTaskItem | null>(null);
  const [form, setForm] = useState<TCompleteTaskForm | null>(null);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const selectedTask = (event as CustomEvent<TTaskItem>).detail;
      if (!selectedTask || selectedTask.completed) return;

      setTask(selectedTask);
      setForm(getInitialForm(selectedTask));
    };

    window.addEventListener(COMPLETE_TASK_MODAL_OPEN_EVENT, handleOpen);

    return () => {
      window.removeEventListener(COMPLETE_TASK_MODAL_OPEN_EVENT, handleOpen);
    };
  }, []);

  const onFieldChange = <TKey extends keyof TCompleteTaskForm>(
    key: TKey,
    value: TCompleteTaskForm[TKey]
  ) => {
    setForm((currentForm) =>
      currentForm
        ? {
            ...currentForm,
            [key]: value,
          }
        : currentForm
    );
  };

  const onClose = () => {
    setTask(null);
    setForm(null);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form) return;

    onComplete({
      ...form,
      rewardLabel:
        form.selectedRewardType === "money"
          ? form.rewardLabel.trim() || "R$ 0,00"
          : "R$ 0,00",
      durationLabel:
        form.selectedRewardType === "time"
          ? form.durationLabel.trim() || "0 min"
          : "0 min",
      note: form.note.trim(),
    });

    onClose();
  };

  return {
    isOpen: !!task && !!form,
    task,
    form,
    onClose,
    onSubmit,
    onFieldChange,
  };
};