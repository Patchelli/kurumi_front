import { FormEvent, useEffect, useRef, useState } from "react";
import { TCreateTaskForm, TPartnerResponse, TTaskItem } from "../Tasks.types";
import { TCreateTaskModalProps } from "./CreateTaskModal.types";
import { formatFinancialCurrency, parseFinancialAmountInput } from "@business/mappers/financialTransaction.mapper";

const CREATE_TASK_MODAL_OPEN_EVENT = "tasks:create-task-modal:open";
const EDIT_TASK_MODAL_OPEN_EVENT = "tasks:edit-task-modal:open";

const emptyTaskForm: TCreateTaskForm = {
  title: "",
  type: "eventual",
  priority: "medium",
  value: "",
  percentage: "",
  timeInMinutes: "",
  startDate: `${new Date().toISOString().slice(0, 10)}T00:00`,
  expiryDate: "",
  frequency: "daily",
  interval: "1",
  weekDays: [],
  partnerApproverIds: [],
};

export const openCreateTaskModal = (mentoredId?: string) => {
  window.dispatchEvent(new CustomEvent<string | undefined>(CREATE_TASK_MODAL_OPEN_EVENT, { detail: mentoredId }));
};

export const openEditTaskModal = (task: TTaskItem) => {
  window.dispatchEvent(new CustomEvent<TTaskItem>(EDIT_TASK_MODAL_OPEN_EVENT, { detail: task }));
};

export const useCreateTaskModalController = ({ onCreate, onUpdate, loadPartners }: TCreateTaskModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<TCreateTaskForm>(emptyTaskForm);
  const [editingTask, setEditingTask] = useState<TTaskItem | null>(null);
  const [partners, setPartners] = useState<TPartnerResponse[]>([]);
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const saving = useRef(false);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const mentoredId = (event as CustomEvent<string | undefined>).detail;
      setEditingTask(null);
      setForm({ ...emptyTaskForm, mentoredId });
      setIsOpen(true);
      setError("");
      setPartners([]);
      void loadPartners().then(setPartners);
    };

    const handleEdit = (event: Event) => {
      const task = (event as CustomEvent<TTaskItem>).detail;
      setEditingTask(task);
      setForm({
        title: task.title,
        type: task.type,
        priority: task.priority,
        value: task.value ? formatFinancialCurrency(task.value) : "",
        percentage: task.percentage?.toString() ?? "",
        timeInMinutes: task.timeInMinutes?.toString() ?? "",
        startDate: task.startDate,
        expiryDate: task.expiryDate ?? "",
        frequency: task.frequency ?? "daily",
        interval: (task.interval ?? 1).toString(),
        weekDays: task.weekDays,
        partnerApproverIds: [],
      });
      setIsOpen(true);
      setError("");
      setPartners([]);
      void loadPartners().then(setPartners);
    };

    window.addEventListener(CREATE_TASK_MODAL_OPEN_EVENT, handleOpen);
    window.addEventListener(EDIT_TASK_MODAL_OPEN_EVENT, handleEdit);
    return () => {
      window.removeEventListener(CREATE_TASK_MODAL_OPEN_EVENT, handleOpen);
      window.removeEventListener(EDIT_TASK_MODAL_OPEN_EVENT, handleEdit);
    };
  }, [loadPartners]);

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
    setEditingTask(null);
    setIsOpen(false);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    const minutes = Number(form.timeInMinutes || 0);
    const value = parseFinancialAmountInput(form.value);
    const percentage = Number(form.percentage || 0);
    const interval = Number(form.interval);

    if (!title || !Number.isInteger(minutes) || minutes < 0) {
      setError("Informe o título e um tempo em minutos válido.");
      return;
    }

    if (form.type === "eventual" && value <= 0 && minutes <= 0) {
      setError("A tarefa eventual precisa oferecer valor ou tempo.");
      return;
    }

    if (form.type === "routine") {
      if (percentage <= 0 && minutes <= 0) {
        setError("A rotina precisa oferecer percentual ou tempo.");
        return;
      }
      if (form.frequency === "daily" && (interval < 1 || interval > 15)) {
        setError("Rotinas diárias repetem a cada 1 a 15 dias.");
        return;
      }
      if (form.frequency === "weekly" && form.weekDays.length === 0) {
        setError("Selecione pelo menos um dia da semana.");
        return;
      }
    }

    if (saving.current) return;
    saving.current = true;
    setSubmitting(true);
    setError("");
    try {
      if (editingTask) await onUpdate(editingTask, { ...form, title });
      else await onCreate({ ...form, title });
      onClose();
    } catch {
      setError("Não foi possível criar a tarefa. Confira os dados e tente novamente.");
    } finally {
      saving.current = false;
      setSubmitting(false);
    }
  };

  return {
    isOpen,
    form,
    onClose,
    onSubmit,
    onFieldChange,
    partners,
    isSubmitting,
    error,
    isEditing: editingTask !== null,
  };
};
