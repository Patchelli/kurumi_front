import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { activityMapper } from "@business/mappers/activity.mapper";
import { formatFinancialCurrency } from "@business/mappers/financialTransaction.mapper";
import { activityService } from "@business/service/Activity.service";
import { toastMessage } from "@src/utils/toastMessage";
import type { TCompleteTaskForm, TCreateTaskForm, TTaskItem, TTaskPriority, TTasksFilter, TPartnerResponse } from "./Tasks.types";

const priorityOrder: TTaskPriority[] = ["high", "medium", "low"];

export const useTasksController = () => {
  const [selectedFilter, setSelectedFilter] = useState<TTasksFilter>("all");
  const [tasks, setTasks] = useState<TTaskItem[]>([]);
  const [partners, setPartners] = useState<TPartnerResponse[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestVersion = useRef(0);

  const refresh = useCallback(async () => {
    const version = ++requestVersion.current;
    setLoading(true);
    setError("");
    try {
      const activities = await activityService.findAll();
      let activePartners: TPartnerResponse[] = [];
      try {
        activePartners = [];
      } catch {
        // Parceiros sÃ³o necessÃ¡rios para criar tarefas com aprovaÃ§Ã£o.
        // A listagem de tarefas continua disponÃ­vel para quem nÃ£o tem esse acesso.
      }
      if (version !== requestVersion.current) return;
      setTasks(activities.map(activityMapper.toItem));
      setPartners(activePartners);
    } catch {
      if (version === requestVersion.current)
        setError("Não foi possível carregar as tarefas.");
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, []);

  const loadPartners = useCallback(async (): Promise<TPartnerResponse[]> => {
    try {
      return await activityService.findPartners();
    } catch {
      return [];
    }
  }, []);

  useEffect(() => {
    void refresh();
    return () => { ++requestVersion.current; };
  }, [refresh]);

  const summary = useMemo(() => {
    const valueOf = (task: TTaskItem) => Number(task.moneyLabel.replace(/\D/g, "")) / 100;
    const earned = tasks.filter(task => task.status === "completed").reduce((total, task) => total + valueOf(task), 0);
    const pending = tasks
      .filter(task => !["completed", "canceled"].includes(task.status))
      .reduce((total, task) => total + valueOf(task), 0);
    return { earnedLabel: formatFinancialCurrency(earned), pendingLabel: formatFinancialCurrency(pending) };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (selectedFilter === "all") return tasks;
    return tasks.filter((task) => task.priority === selectedFilter);
  }, [selectedFilter, tasks]);

  const groupedTasks = useMemo(() => {
    return priorityOrder.map((priority) => ({
      priority,
      items: filteredTasks.filter((task) => task.priority === priority),
    }));
  }, [filteredTasks]);

  const onCreateTask = async (form: TCreateTaskForm) => {
    const saved = await activityService.register(activityMapper.toRequest(form));
    if (saved <= 0) throw new Error("A tarefa não foi salva.");
    await refresh();
    toastMessage("Tarefa criada.", "success");
  };

  const onUpdateTask = async (task: TTaskItem, form: TCreateTaskForm) => {
    const updated = await activityService.update(task.id, activityMapper.toRequest(form));
    if (updated <= 0) throw new Error("A tarefa não foi atualizada.");
    await refresh();
    toastMessage("Tarefa atualizada.", "success");
  };

  const onDeleteTask = async (task: TTaskItem) => {
    if (!window.confirm(task.recurring
      ? "Interromper esta rotina? As ocorrências já registradas serão mantidas."
      : `Excluir a tarefa “${task.title}”?`)) return;
    try {
      const deleted = await activityService.remove(task.id);
      if (deleted <= 0) throw new Error("A tarefa não foi excluída.");
      await refresh();
      toastMessage(task.recurring ? "Rotina interrompida." : "Tarefa excluída.", "success");
    } catch {
      toastMessage("Não foi possível excluir a tarefa.", "error");
    }
  };

  const onCompleteTask = async (form: TCompleteTaskForm) => {
    const completed = await activityService.complete(form.taskId, form.selectedRewardType);
    if (!completed) throw new Error("A tarefa não foi concluída.");
    await refresh();
    toastMessage("Conclusão registrada.", "success");
  };

  const onUndoCompleteTask = async (task: TTaskItem) => {
    if (!window.confirm(`Desfazer a conclusão de “${task.title}”? A recompensa será devolvida.`)) return;

    try {
      const undone = await activityService.undoComplete(task.id);
      if (!undone) throw new Error("A conclusão não foi desfeita.");
      await refresh();
      toastMessage("Conclusão desfeita.", "success");
    } catch {
      toastMessage("Não foi possível desfazer a conclusão.", "error");
    }
  };

  const onApproveTask = async (task: TTaskItem) => {
    try {
      const approved = await activityService.approve(task.id);
      if (!approved) throw new Error("A aprovação não foi registrada.");
      await refresh();
      toastMessage("Aprovação registrada.", "success");
    } catch {
      toastMessage("Não foi possível registrar a aprovação.", "error");
    }
  };

  return {
    selectedFilter,
    setSelectedFilter,
    summary,
    groupedTasks,
    partners,
    loadPartners,
    isLoading,
    error,
    refresh,
    onCreateTask,
    onUpdateTask,
    onDeleteTask,
    onCompleteTask,
    onUndoCompleteTask,
    onApproveTask,
  };
};
