import { FormEvent, useEffect, useRef, useState } from "react";
import { TCompleteTaskForm, TTaskItem } from "../Tasks.types";
import { TCompleteTaskModalProps } from "./CompleteTaskModal.types";
import { goalService } from "@business/service/Goal.service";
import type { TGoalResponse } from "@business/dto/response/goal.response";

const COMPLETE_TASK_MODAL_OPEN_EVENT = "tasks:complete-task-modal:open";

const getInitialForm = (task: TTaskItem): TCompleteTaskForm => ({
  taskId: task.id,
  selectedRewardType: task.canChooseMoney ? "money" : "time",
  destination: "wallet",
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
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [goals, setGoals] = useState<TGoalResponse[]>([]);
  const saving = useRef(false);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const selectedTask = (event as CustomEvent<TTaskItem>).detail;
      if (!selectedTask || selectedTask.completed) return;

      setTask(selectedTask);
      setForm(getInitialForm(selectedTask));
      setError("");
      void goalService.findAll().then(setGoals).catch(() => setGoals([]));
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
            ...(key === "selectedRewardType" ? { goalId: undefined, destination: "wallet" } : {}),
            ...(key === "destination" && value === "wallet" ? { goalId: undefined } : {}),
          }
        : currentForm
    );
  };

  const onClose = () => {
    setTask(null);
    setForm(null);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form) return;

    if (form.destination === "goal" && !form.goalId) {
      setError("Selecione uma meta para receber a recompensa.");
      return;
    }

    if (saving.current) return;
    saving.current = true;
    setSubmitting(true);
    setError("");
    try {
      await onComplete({ ...form, goalId: form.destination === "goal" ? form.goalId : undefined });
      onClose();
    } catch {
      setError("Não foi possível registrar a conclusão.");
    } finally {
      saving.current = false;
      setSubmitting(false);
    }
  };

  return {
    isOpen: !!task && !!form,
    task,
    form,
    onClose,
    onSubmit,
    onFieldChange,
    isSubmitting,
    error,
    goals,
  };
};
