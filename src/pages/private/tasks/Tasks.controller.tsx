import { useMemo, useState } from "react";
import {
  TCompleteTaskForm,
  TCreateTaskForm,
  TTaskItem,
  TTaskPriority,
  TTasksFilter,
  TTasksSummary,
} from "./Tasks.types";

const mockTasks: TTaskItem[] = [
  {
    id: "task-1",
    title: "Fazer exercícios 30min",
    rewardLabel: "R$ 10,00",
    durationLabel: "+20min",
    priority: "high",
    frequency: "daily",
  },
  {
    id: "task-2",
    title: "Revisar finanças da semana",
    rewardLabel: "R$ 25,00",
    durationLabel: "",
    priority: "high",
    frequency: "weekly",
  },
  {
    id: "task-3",
    title: "Ler 20 páginas",
    rewardLabel: "R$ 8,00",
    durationLabel: "+15min",
    priority: "medium",
    frequency: "daily",
  },
  {
    id: "task-4",
    title: "Meditar 15 minutos",
    rewardLabel: "R$ 5,00",
    durationLabel: "+10min",
    priority: "medium",
    frequency: "daily",
    completed: true,
    disabled: true,
  },
  {
    id: "task-5",
    title: "Preparar refeições da semana",
    rewardLabel: "R$ 30,00",
    durationLabel: "+60min",
    priority: "medium",
    frequency: "weekly",
  },
  {
    id: "task-6",
    title: "Estudar React por 1h",
    rewardLabel: "R$ 0,00",
    durationLabel: "+30min",
    priority: "low",
    frequency: "monthly",
  },
  {
    id: "task-7",
    title: "Organizar escritório",
    rewardLabel: "R$ 20,00",
    durationLabel: "+45min",
    priority: "low",
    frequency: "weekly",
  },
];

const priorityOrder: TTaskPriority[] = ["high", "medium", "low"];

export const useTasksController = () => {
  const [selectedFilter, setSelectedFilter] = useState<TTasksFilter>("all");
  const [tasks, setTasks] = useState<TTaskItem[]>(mockTasks);

  const summary: TTasksSummary = useMemo(
    () => ({
      earnedLabel: "R$ 5,00",
      pendingLabel: "R$ 93,00",
    }),
    []
  );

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

  const onCreateTask = (data: TCreateTaskForm) => {
    setTasks((currentTasks) => [
      {
        id: `task-${Date.now()}`,
        ...data,
      },
      ...currentTasks,
    ]);
  };

  const onDeleteTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const onCompleteTask = (data: TCompleteTaskForm) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === data.taskId
          ? {
              ...task,
              rewardLabel: data.rewardLabel,
              durationLabel: data.durationLabel,
              completed: true,
              disabled: true,
            }
          : task
      )
    );
  };

  return {
    selectedFilter,
    setSelectedFilter,
    summary,
    groupedTasks,
    onCreateTask,
    onDeleteTask,
    onCompleteTask,
  };
};
