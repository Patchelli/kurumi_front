import { useEffect, useMemo, useState } from "react";

export type THomeSummary = {
  availableBalanceFormatted: string;
  availableBalanceHint: string;
  earnedFormatted: string;
  earnedHint: string;
  completedTasksText: string;
  completedTasksProgress: number;
  nextPeriodTasks: number;
  nextPeriodPotentialFormatted: string;
};

export type THomeChartPoint = {
  label: string;
  value: number;
};

export type THomeAlertUI = {
  id: string;
  title: string;
  description?: string;
};

export type THomeActivity = {
  id: string;
  title: string;
  subtitle?: string;
  whenHuman: string;
};

export type THomeExpenseCategory = {
  id: string;
  label: string;
  value: number;
  formatted: string;
  color: string;
};

const mockSummary: THomeSummary = {
  availableBalanceFormatted: "R$ 3.315,00",
  availableBalanceHint: "+R$ 5,00 de recompensas",
  earnedFormatted: "R$ 5,00",
  earnedHint: "+ 10 min de lazer este mês",
  completedTasksText: "1/7",
  completedTasksProgress: 18,
  nextPeriodTasks: 6,
  nextPeriodPotentialFormatted: "R$ 93,00",
};

const mockChart: THomeChartPoint[] = [
  { label: "Seg", value: 2 },
  { label: "Ter", value: 4 },
  { label: "Qua", value: 1 },
  { label: "Qui", value: 3 },
  { label: "Sex", value: 5 },
  { label: "Sáb", value: 0.8 },
  { label: "Dom", value: 0 },
];

const mockAlerts: THomeAlertUI[] = [
  {
    id: "alert-main",
    title: "Estamos sem água!",
    description:
      "O nível da água para os animais está muito baixo. Precisamos de água para continuar fortes.",
  },
  {
    id: "insight-reward",
    title: "Potencial de recompensa",
    description: "Se concluir 6 tarefas, você libera R$ 93,00",
  },
  {
    id: "insight-trend",
    title: "Tendência",
    description:
      "Seus picos de gasto coincidem com semanas mais cheias. Planeje as tarefas com antecedência!",
  },
  {
    id: "insight-sequence",
    title: "Sequência",
    description:
      "Você está numa sequência de 3 dias completando tarefas. Continue assim!",
  },
];

const mockRecentActivity: THomeActivity[] = [
  {
    id: "task-1",
    title: "Estudar React por 1h",
    subtitle: "R$ 0,00",
    whenHuman: "+30min",
  },
  {
    id: "task-2",
    title: "Fazer exercícios 30min",
    subtitle: "R$ 10,00",
    whenHuman: "+20min",
  },
  {
    id: "task-3",
    title: "Ler 20 páginas",
    subtitle: "R$ 8,00",
    whenHuman: "+15min",
  },
  {
    id: "task-4",
    title: "Organizar escritório",
    subtitle: "R$ 20,00",
    whenHuman: "+45min",
  },
];

const mockExpenses: THomeExpenseCategory[] = [
  {
    id: "food",
    label: "Alimentação",
    value: 385,
    formatted: "R$ 385,00",
    color: "#C6FF00",
  },
  {
    id: "housing",
    label: "Moradia",
    value: 1800,
    formatted: "R$ 1.800,00",
    color: "#7CB342",
  },
  {
    id: "transport",
    label: "Transporte",
    value: 540,
    formatted: "R$ 540,00",
    color: "#F4B400",
  },
  {
    id: "health",
    label: "Saúde",
    value: 210,
    formatted: "R$ 210,00",
    color: "#FF7043",
  },
];

export const useHomeController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<THomeSummary | null>(null);
  const [chart, setChart] = useState<THomeChartPoint[]>([]);
  const [alertsRaw, setAlertsRaw] = useState<THomeAlertUI[]>([]);
  const [recentActivity, setRecentActivity] = useState<THomeActivity[]>([]);
  const [expensesByCategory, setExpensesByCategory] = useState<THomeExpenseCategory[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<"today" | "week" | "month">("month");

  const loadHome = async () => {
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 220));
      setSummary(mockSummary);
      setChart(mockChart);
      setAlertsRaw(mockAlerts);
      setRecentActivity(mockRecentActivity);
      setExpensesByCategory(mockExpenses);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHome();
  }, []);

  const alerts = useMemo(() => alertsRaw, [alertsRaw]);

  const onPeriodChange = (period: "today" | "week" | "month") => {
    setSelectedPeriod(period);
  };

  return {
    isLoading,
    summary,
    chart,
    alerts,
    recentActivity,
    expensesByCategory,
    selectedPeriod,
    onPeriodChange,
  };
};