import z from "zod";

export const ZSystemPlanResponse = z.object({
   id: z.number(),
   name: z.string().optional(),
   description: z.string().optional(),
   price: z.number().optional(),
   features: z.array(z.string()).optional(),
   isActive: z.boolean().optional(),
   createdAt: z.date().optional(),
   updatedAt: z.date().optional(),
});

export type TSystemPlanResponse = z.infer<typeof ZSystemPlanResponse>;
