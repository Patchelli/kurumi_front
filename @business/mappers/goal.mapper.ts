import type { TGoalCreateRequest, TGoalTransactionRequest } from "@business/dto/request/goal.request";
import type { TGoalResponse } from "@business/dto/response/goal.response";
import { formatFinancialCurrency, parseFinancialAmountInput } from "./financialTransaction.mapper";
import type { TCreateGoalForm, TGoalItem } from "@pages/private/goals/Goals.controller";

const toRequest = (form: TCreateGoalForm): TGoalCreateRequest => ({
  title: form.title.trim(),
  description: form.description?.trim(),
  type: form.category === "financial" ? "money" : "time",
  targetAmount: form.category === "financial" ? parseFinancialAmountInput(form.targetValue) : Number(form.targetValue),
});

const toTransaction = (goalId: number, amount: string, category: TGoalItem["category"], moneySource?: TGoalTransactionRequest["moneySource"], moneyDestination?: TGoalTransactionRequest["moneyDestination"]): TGoalTransactionRequest => ({
  goalId,
  amount: category === "financial" ? parseFinancialAmountInput(amount) : Number(amount),
  moneySource,
  moneyDestination,
});

const toItem = (goal: TGoalResponse): TGoalItem => {
  const category = goal.type === "money" ? "financial" : "leisure";
  const progressPercent = goal.targetAmount > 0
    ? Math.min(100, Number((goal.currentAmount / goal.targetAmount * 100).toFixed(2)))
    : 0;
  const format = (value: number) => category === "financial" ? formatFinancialCurrency(value) : `${Math.round(value)} min`;
  return { id: String(goal.goalId), title: goal.title, description: goal.description, category, kind: category === "financial" ? "reserve" : "reading", currentLabel: format(goal.currentAmount), targetLabel: format(goal.targetAmount), progressPercent, progressLabel: `${progressPercent}% concluído`, accent: category === "financial" ? "green" : "blue" };
};

export const goalMapper = { toRequest, toTransaction, toItem };
