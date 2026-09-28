import { TFinancialTransactionRequest } from "../dto/request/financialTransaction.request";
import { TFinancialTransactionResponse } from "../dto/response/financialTransaction.response";
import { EMask } from "@business/enum/EMask";
import { useMask } from "@src/extensions/mask";
import type { TCreateTransactionForm, TTransactionItem } from "@pages/private/transactions/Transactions.controller";

export const formatFinancialCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export const formatFinancialAmountInput = (value: string) =>
  useMask(value, EMask.MONEY);

export const parseFinancialAmountInput = (value: string) => {
  const cents = value.replace(/\D/g, "");
  return cents ? Number(cents) / 100 : 0;
};

function toRequest(form: TCreateTransactionForm): TFinancialTransactionRequest {
  return { ...form, title: form.title.trim(), description: form.description.trim(),
    category: form.category.trim(), amount: parseFinancialAmountInput(form.amount), date: `${form.date}T00:00:00` };
}
function toForm(item: TFinancialTransactionResponse): TCreateTransactionForm {
  return { ...item, amount: formatFinancialCurrency(item.amount), date: item.date.slice(0, 10) };
}
function toItem(item: TFinancialTransactionResponse): TTransactionItem {
  const [year, month, day] = item.date.slice(0, 10).split("-");
  return { ...item, id: String(item.id), dateLabel: `${day}/${month}/${year}`,
    amountFormatted: `${item.kind === "income" ? "+" : "-"}${formatFinancialCurrency(item.amount)}` };
}
export const financialTransactionMapper = { toRequest, toForm, toItem };
