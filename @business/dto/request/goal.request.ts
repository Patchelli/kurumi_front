export type TGoalCreateRequest = { title: string; description?: string; type: "money" | "time"; targetAmount: number; };
export type TGoalTransactionRequest = { goalId: number; amount: number; moneySource?: "leisure" | "reserve" | "bonus" | "unallocated"; moneyDestination?: "moneyBox" | "leisure" | "reserve" | "bonus" | "unallocated"; };
export type TGoalUpdateRequest = { goalId: number; title: string; description?: string; targetAmount: number; };
