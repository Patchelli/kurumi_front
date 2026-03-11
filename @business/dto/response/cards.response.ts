import z from "zod";

export const ZCardsResponse = z.object({
   id: z.number(),
   title: z.string().optional(),
   description: z.string().optional(),
   value: z.number().optional(),
   isActive: z.boolean().optional(),
   createdAt: z.date().optional(),
   updatedAt: z.date().optional(),
});

export type TCardsResponse = z.infer<typeof ZCardsResponse>;
