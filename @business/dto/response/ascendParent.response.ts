import z from "zod";

export const ZAscendParentResponse = z.object({
   id: z.number(),
   name: z.string().optional(),
   isAlive: z.boolean().optional(),
   birthDate: z.date().optional(),
   deathDate: z.date().optional(),
   idHolder: z.number().optional(),
   createdAt: z.date().optional(),
   updatedAt: z.date().optional(),
});

export type TAscendParentResponse = z.infer<typeof ZAscendParentResponse>;
