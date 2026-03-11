import z from "zod";

export const ZUnionAscendantSecondResponse = z.object({
   id: z.number(),
   name: z.string().optional(),
   birthDate: z.date().optional(),
   deathDate: z.date().optional(),
   marriageDate: z.date().optional(),
   isAlive: z.boolean().optional(),
   idAscendantSecond: z.number().optional(),
   createdAt: z.date().optional(),
   updatedAt: z.date().optional(),
});

export type TUnionAscendantSecondResponse = z.infer<
   typeof ZUnionAscendantSecondResponse
>;
