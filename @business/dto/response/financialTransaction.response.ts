import { TFinancialTransactionRequest } from "../request/financialTransaction.request";
export type TFinancialTransactionResponse = TFinancialTransactionRequest & { id: number };
export type TFinancialSummaryResponse = {
  totalIncome: number; totalExpense: number; netBalance: number;
  reserve: number; leisure: number; bonus: number; unallocated: number;
  reservePercent: number; leisurePercent: number; bonusPercent: number;
};
