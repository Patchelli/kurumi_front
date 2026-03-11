import z from "zod";

export const ZExpensesRequest = z.object({
   id: z.number().optional(),
   amount: z.number().optional(),
   aquisitionDate: z.string().optional(),
   expenseDescription: z.string().optional(),
   idReview: z.number(),
});

export type TExpensesRequest = z.infer<typeof ZExpensesRequest>;
