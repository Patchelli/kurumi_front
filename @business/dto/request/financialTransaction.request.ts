export type TFinancialKind = "income" | "expense";
export type TFinancialStatus = "paid" | "to_pay" | "late" | "canceled";
export type TFinancialTransactionRequest = {
  title: string;
  description: string;
  amount: number;
  date: string;
  status: TFinancialStatus;
  kind: TFinancialKind;
  category: string;
  recurring: boolean;
};
export type TFinancialDistributionRequest = { reserve: number; leisure: number; bonus: number };
