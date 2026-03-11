import z from "zod";

export const ZClientUserResponse = z.object({
   id: z.number(),
   email: z.string().optional(),
   name: z.string().optional(),
   isActive: z.boolean().optional(),
   idClient: z.number().optional(),
   createdAt: z.date().optional(),
   updatedAt: z.date().optional(),
});

export type TClientUserResponse = z.infer<typeof ZClientUserResponse>;
