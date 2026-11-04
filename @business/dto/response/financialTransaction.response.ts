import { TFinancialTransactionRequest } from "../request/financialTransaction.request";
export type TFinancialTransactionResponse = TFinancialTransactionRequest & { id: number; moneyBoxAmount: number };
export type TFinancialSummaryResponse = {
  totalIncome: number; totalExpense: number; netBalance: number;
  reserve: number; leisure: number; bonus: number; unallocated: number; moneyBox: number; moneyGoalsAmount: number;
  reservePercent: number; leisurePercent: number; bonusPercent: number;
};
export type TMoneyBoxSourceBalance = { source: "leisure" | "bonus" | "goalRedemption"; amount: number };
