import z from "zod";

export const ZDebtsRequest = z.object({
   id: z.number().optional(),
   creditorName: z.string().optional(),
   amount: z.number().optional(),
   amountToPay: z.number().optional(),
   debtType: z.string().optional().nullable(),
   aquisitionDate: z.string().optional(),
   debtRecurrence: z.string().optional().nullable(),
   debtDescription: z.string().optional(),
   idGoods: z.number().optional(),
   idReview: z.number(),
   commonBenefit: z.boolean().optional().nullable(),
});

export type TDebtsRequest = z.infer<typeof ZDebtsRequest>;
