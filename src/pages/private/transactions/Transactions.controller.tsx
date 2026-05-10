import { useMemo, useState } from "react";

export type TTransactionsRange = "today" | "week" | "month";
export type TTransactionStatus = "all" | "to_pay" | "paid" | "late";
export type TTransactionKind = "income" | "expense";
export type TCreateTransactionStatus = "to_pay" | "paid" | "late";

export type TTransactionItem = {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  status: "paid" | "to_pay" | "late";
  recurring?: boolean;
  kind: TTransactionKind;
  amountFormatted: string;
};

export type TCreateTransactionForm = {
  title: string;
  description: string;
  amount: string;
  date: string;
  status: TCreateTransactionStatus;
  kind: TTransactionKind;
  category: string;
  recurring: boolean;
};

const mockTransactions: TTransactionItem[] = [
  {
    id: "tx-1",
    title: "Salário",
    description: "Salário mensal",
    dateLabel: "28/02/2026",
    status: "paid",
    recurring: true,
    kind: "income",
    amountFormatted: "+R$ 5.500,00",
  },
  {
    id: "tx-2",
    title: "Aluguel",
    description: "Aluguel mensal",
    dateLabel: "04/03/2026",
    status: "paid",
    recurring: true,
    kind: "expense",
    amountFormatted: "-R$ 1.800,00",
  },
  {
    id: "tx-3",
    title: "Alimentação",
    description: "Supermercado",
    dateLabel: "02/03/2026",
    status: "paid",
    kind: "expense",
    amountFormatted: "-R$ 320,00",
  },
  {
    id: "tx-4",
    title: "Transporte",
    description: "Uber e ônibus",
    dateLabel: "06/03/2026",
    status: "paid",
    kind: "expense",
    amountFormatted: "-R$ 150,00",
  },
  {
    id: "tx-5",
    title: "Plano de Saúde",
    description: "Mensal",
    dateLabel: "09/03/2026",
    status: "late",
    recurring: true,
    kind: "expense",
    amountFormatted: "-R$ 450,00",
  },
  {
    id: "tx-6",
    title: "Farmácia",
    description: "Medicamentos",
    dateLabel: "07/03/2026",
    status: "paid",
    kind: "expense",
    amountFormatted: "-R$ 85,00",
  },
  {
    id: "tx-7",
    title: "Renda Extra",
    description: "Freelance",
    dateLabel: "08/03/2026",
    status: "paid",
    kind: "income",
    amountFormatted: "+R$ 800,00",
  },
  {
    id: "tx-8",
    title: "Internet",
    description: "Internet fibra",
    dateLabel: "14/03/2026",
    status: "to_pay",
    recurring: true,
    kind: "expense",
    amountFormatted: "-R$ 120,00",
  },
  {
    id: "tx-9",
    title: "Alimentação",
    description: "Restaurante",
    dateLabel: "11/03/2026",
    status: "paid",
    kind: "expense",
    amountFormatted: "-R$ 65,00",
  },
];

const formatCurrency = (value: string, kind: TTransactionKind) => {
  const amount = Number(value.replace(/\./g, "").replace(",", "."));
  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(amount) ? amount : 0);

  return `${kind === "income" ? "+" : "-"}${formatted}`;
};

const formatDateLabel = (value: string) => {
  if (!value) return "";

  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return value;

  return `${day}/${month}/${year}`;
};

export const useTransactionsController = () => {
  const [selectedRange, setSelectedRange] = useState<TTransactionsRange>("week");
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<TTransactionStatus>("all");
  const [transactions, setTransactions] =
    useState<TTransactionItem[]>(mockTransactions);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const normalizedSearch = search.toLowerCase();
      const matchesSearch =
        !search ||
        item.title.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch) ||
        item.dateLabel.includes(search);

      const matchesStatus =
        selectedStatus === "all"
          ? true
          : selectedStatus === "paid"
            ? item.status === "paid"
            : selectedStatus === "to_pay"
              ? item.status === "to_pay"
              : item.status === "late";

      return matchesSearch && matchesStatus;
    });
  }, [search, selectedStatus, transactions]);

  const onCreateTransaction = (data: TCreateTransactionForm) => {
    setTransactions((currentTransactions) => [
      {
        id: `tx-${Date.now()}`,
        title: data.title.trim(),
        description: data.description.trim() || data.category,
        dateLabel: formatDateLabel(data.date),
        status: data.status,
        recurring: data.recurring,
        kind: data.kind,
        amountFormatted: formatCurrency(data.amount, data.kind),
      },
      ...currentTransactions,
    ]);
  };

  return {
    selectedRange,
    setSelectedRange,
    search,
    setSearch,
    selectedStatus,
    setSelectedStatus,
    transactions: filteredTransactions,
    onCreateTransaction,
  };
};
