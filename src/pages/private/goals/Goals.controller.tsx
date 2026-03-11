import { useMemo, useState } from "react";

export type TGoalCategory = "financial" | "leisure";
export type TGoalKind = "reserve" | "travel" | "notebook" | "reading" | "rest";
export type TGoalsHeaderRange = "today" | "week" | "month";

export type TGoalItem = {
  id: string;
  title: string;
  category: TGoalCategory;
  kind: TGoalKind;
  currentLabel: string;
  targetLabel: string;
  progressPercent: number;
  progressLabel: string;
  accent: "green" | "blue";
};

export type TGoalsSummary = {
  moneyLabel: string;
  leisureLabel: string;
  helperText: string;
};

const mockGoals: TGoalItem[] = [
  {
    id: "goal-1",
    title: "Reserva de emergência",
    category: "financial",
    kind: "reserve",
    currentLabel: "R$ 3.500,00",
    targetLabel: "R$ 10.000,00",
    progressPercent: 35,
    progressLabel: "35% concluído",
    accent: "green",
  },
  {
    id: "goal-2",
    title: "Viagem de férias",
    category: "financial",
    kind: "travel",
    currentLabel: "R$ 1.200,00",
    targetLabel: "R$ 5.000,00",
    progressPercent: 24,
    progressLabel: "24% concluído",
    accent: "green",
  },
  {
    id: "goal-3",
    title: "Novo notebook",
    category: "financial",
    kind: "notebook",
    currentLabel: "R$ 2.800,00",
    targetLabel: "R$ 4.500,00",
    progressPercent: 62,
    progressLabel: "62% concluído",
    accent: "green",
  },
  {
    id: "goal-4",
    title: "Tempo de leitura semanal",
    category: "leisure",
    kind: "reading",
    currentLabel: "120 min",
    targetLabel: "300 min",
    progressPercent: 40,
    progressLabel: "40% concluído",
    accent: "blue",
  },
  {
    id: "goal-5",
    title: "Horas de descanso",
    category: "leisure",
    kind: "rest",
    currentLabel: "280 min",
    targetLabel: "600 min",
    progressPercent: 47,
    progressLabel: "47% concluído",
    accent: "blue",
  },
];

export const useGoalsController = () => {
  const [selectedHeaderRange, setSelectedHeaderRange] =
    useState<TGoalsHeaderRange>("week");

  const summary = useMemo<TGoalsSummary>(
    () => ({
      moneyLabel: "R$ 5,00",
      leisureLabel: "10 min",
      helperText: "Continue concluindo tarefas para alimentar suas metas!",
    }),
    []
  );

  const financialGoals = useMemo(
    () => mockGoals.filter((goal) => goal.category === "financial"),
    []
  );

  const leisureGoals = useMemo(
    () => mockGoals.filter((goal) => goal.category === "leisure"),
    []
  );

  const onHeaderRangeChange = (value: TGoalsHeaderRange) => {
    setSelectedHeaderRange(value);
  };

  return {
    selectedHeaderRange,
    onHeaderRangeChange,
    summary,
    financialGoals,
    leisureGoals,
  };
};