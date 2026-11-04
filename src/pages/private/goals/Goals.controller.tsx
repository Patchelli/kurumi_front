import { useCallback, useEffect, useMemo, useState } from "react";
import { goalMapper } from "@business/mappers/goal.mapper";
import { goalService } from "@business/service/Goal.service";
import { notifyTimeBalanceChanged } from "@business/service/TimeBalance.service";
import { financialTransactionService } from "@business/service/FinancialTransaction.service";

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
  description?: string;
};

export type TGoalsSummary = {
  moneyLabel: string;
  leisureLabel: string;
  helperText: string;
};

export type TCreateGoalForm = {
  title: string;
  category: TGoalCategory;
  targetValue: string;
  description?: string;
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

const parseNumber = (value: string) => {
  const normalized = value.replace(/[^0-9,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatGoalValue = (category: TGoalCategory, value: number) => {
  if (category === "financial") {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }

  return `${Math.round(value)} min`;
};

export const useGoalsController = () => {
  const [selectedHeaderRange, setSelectedHeaderRange] =
    useState<TGoalsHeaderRange>("week");
  const [goals, setGoals] = useState<TGoalItem[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<TGoalItem | null>(null);
  const [goalToDelete, setGoalToDelete] = useState<TGoalItem | null>(null);
  const [moneySourceBalances, setMoneySourceBalances] = useState({ leisure: 0, reserve: 0, bonus: 0, unallocated: 0 });

  const refresh = useCallback(async () => {
    const [response, financial] = await Promise.all([goalService.findAll(), financialTransactionService.summary()]);
    setGoals(response.map(goalMapper.toItem));
    setMoneySourceBalances({ leisure: financial.leisure, reserve: financial.reserve, bonus: financial.bonus, unallocated: financial.unallocated });
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const summary = useMemo<TGoalsSummary>(
    () => {
      const money = goals
        .filter((goal) => goal.category === "financial")
        .reduce((total, goal) => total + parseNumber(goal.currentLabel), 0);
      const time = goals
        .filter((goal) => goal.category === "leisure")
        .reduce((total, goal) => total + Number(goal.currentLabel.replace(/\D/g, "")), 0);

      return {
        moneyLabel: formatGoalValue("financial", money),
        leisureLabel: formatGoalValue("leisure", time),
        helperText: goals.length === 0
          ? "Crie sua primeira meta para começar seu planejamento."
          : "Acompanhe o acumulado das suas metas.",
      };
    },
    [goals]
  );

  const financialGoals = useMemo(
    () => goals.filter((goal) => goal.category === "financial"),
    [goals]
  );

  const leisureGoals = useMemo(
    () => goals.filter((goal) => goal.category === "leisure"),
    [goals]
  );

  const onHeaderRangeChange = (value: TGoalsHeaderRange) => {
    setSelectedHeaderRange(value);
  };

  const onCreateGoal = async (data: TCreateGoalForm) => {
    const created = await goalService.register(goalMapper.toRequest(data));
    if (created <= 0) return;
    await refresh();
    /*
    const currentValue = parseNumber(data.currentValue);
    const targetValue = parseNumber(data.targetValue);
    const progressPercent =
      targetValue > 0 ? Math.min(Math.round((currentValue / targetValue) * 100), 100) : 0;

    setGoals((currentGoals) => [
      {
        id: `goal-${Date.now()}`,
        title: data.title.trim(),
        category: data.category,
        kind: data.category === "financial" ? "reserve" : "reading",
        currentLabel: formatGoalValue(data.category, currentValue),
        targetLabel: formatGoalValue(data.category, targetValue),
        progressPercent,
        progressLabel: `${progressPercent}% concluido`,
        accent: data.category === "financial" ? "green" : "blue",
        description: data.description?.trim(),
      },
      ...currentGoals,
    ]);
    */
  };

  const onOpenGoalDetails = (goal: TGoalItem) => {
    setSelectedGoal(goal);
  };

  const onCloseGoalDetails = () => {
    setSelectedGoal(null);
  };

  const onGoalTransaction = async (goal: TGoalItem, amount: string, redeem: boolean, moneySource?: "leisure" | "reserve" | "bonus" | "unallocated", moneyDestination?: "moneyBox" | "leisure" | "reserve" | "bonus" | "unallocated") => {
    const request = goalMapper.toTransaction(Number(goal.id), amount, goal.category, moneySource, moneyDestination);
    const saved = redeem ? await goalService.redeem(request) : await goalService.deposit(request);
    if (!saved) throw new Error("Goal transaction failed");
    await refresh();
    notifyTimeBalanceChanged();
  };
  const onDeleteGoal = (goal: TGoalItem) => {
    setGoalToDelete(goal);
  };
  const onCancelDeleteGoal = () => setGoalToDelete(null);
  const onConfirmDeleteGoal = async () => {
    if (!goalToDelete) return;
    if (!await goalService.remove(Number(goalToDelete.id))) throw new Error("Goal delete failed");
    setSelectedGoal(null);
    setGoalToDelete(null);
    await refresh();
  };
  const onUpdateGoal = async (goal: TGoalItem, title: string, description: string, targetValue: string) => {
    const targetAmount = goal.category === "financial" ? parseNumber(targetValue) : Number(targetValue.replace(/\D/g, ""));
    if (!await goalService.update({ goalId: Number(goal.id), title, description, targetAmount })) throw new Error("Goal update failed");
    await refresh();
  };

  return {
    selectedHeaderRange,
    onHeaderRangeChange,
    summary,
    financialGoals,
    leisureGoals,
    onCreateGoal,
    refresh,
    selectedGoal,
    moneySourceBalances,
    onOpenGoalDetails,
    onCloseGoalDetails,
    onGoalTransaction,
    onDeleteGoal,
    goalToDelete,
    onCancelDeleteGoal,
    onConfirmDeleteGoal,
    onUpdateGoal,
  };
};
