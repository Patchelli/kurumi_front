import { useEffect, useState } from "react";

export type TFinanceSummary = {
  incomeFormatted: string;
  expensesFormatted: string;
  balanceFormatted: string;
};

export type TFinanceBarPoint = {
  label: string;
  value: number;
};

export type TFinanceLinePoint = {
  label: string;
  value: number;
};

export type TFinanceCategory = {
  id: string;
  name: string;
  amountFormatted: string;
  percentLabel: string;
  color: string;
};

export type TFinancesRange = "monthly" | "quarterly" | "yearly";
export type TFinancesHeaderRange = "today" | "week" | "month";

const mockSummary: TFinanceSummary = {
  incomeFormatted: "R$ 6.300,00",
  expensesFormatted: "R$ 2.990,00",
  balanceFormatted: "R$ 3.310,00",
};

const mockIncomeVsExpenses: TFinanceBarPoint[] = [
  { label: "Out", value: 68 },
  { label: "Nov", value: 78 },
  { label: "Dez", value: 67 },
  { label: "Jan", value: 67 },
  { label: "Fev", value: 74 },
  { label: "Mar", value: 78 },
];

const mockExpenseTrend: TFinanceLinePoint[] = [
  { label: "S1", value: 44 },
  { label: "S2", value: 55 },
  { label: "S3", value: 39 },
  { label: "S4", value: 66 },
];

const mockCategories: TFinanceCategory[] = [
  {
    id: "rent",
    name: "Aluguel",
    amountFormatted: "R$ 1.800,00",
    percentLabel: "60% do total",
    color: "#7CB342",
  },
  {
    id: "food",
    name: "Alimentação",
    amountFormatted: "R$ 385,00",
    percentLabel: "13% do total",
    color: "#C6FF00",
  },
  {
    id: "transport",
    name: "Transporte",
    amountFormatted: "R$ 150,00",
    percentLabel: "5% do total",
    color: "#4CAF50",
  },
  {
    id: "health",
    name: "Plano de Saúde",
    amountFormatted: "R$ 450,00",
    percentLabel: "15% do total",
    color: "#F4B400",
  },
  {
    id: "pharmacy",
    name: "Farmácia",
    amountFormatted: "R$ 85,00",
    percentLabel: "3% do total",
    color: "#FF7043",
  },
  {
    id: "internet",
    name: "Internet",
    amountFormatted: "R$ 120,00",
    percentLabel: "4% do total",
    color: "#42A5F5",
  },
];

export const useFinancesController = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRange, setSelectedRange] = useState<TFinancesRange>("monthly");
  const [selectedHeaderRange, setSelectedHeaderRange] =
    useState<TFinancesHeaderRange>("week");

  const [summary, setSummary] = useState<TFinanceSummary | null>(null);
  const [incomeVsExpenses, setIncomeVsExpenses] = useState<TFinanceBarPoint[]>([]);
  const [expenseTrend, setExpenseTrend] = useState<TFinanceLinePoint[]>([]);
  const [categories, setCategories] = useState<TFinanceCategory[]>([]);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 220));
        setSummary(mockSummary);
        setIncomeVsExpenses(mockIncomeVsExpenses);
        setExpenseTrend(mockExpenseTrend);
        setCategories(mockCategories);
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  const onRangeChange = (value: TFinancesRange) => {
    setSelectedRange(value);
  };

  const onHeaderRangeChange = (value: TFinancesHeaderRange) => {
    setSelectedHeaderRange(value);
  };

  return {
    isLoading,
    selectedRange,
    onRangeChange,
    selectedHeaderRange,
    onHeaderRangeChange,
    summary,
    incomeVsExpenses,
    expenseTrend,
    categories,
  };
};