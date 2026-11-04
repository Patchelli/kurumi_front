export type TGoalResponse = { goalId: number; title: string; description?: string; type: "money" | "time"; targetAmount: number; currentAmount: number; isCompleted: boolean; };
