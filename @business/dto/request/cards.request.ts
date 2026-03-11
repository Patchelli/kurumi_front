import z from "zod";

// Save Request Schema
export const ZCardsRequest = z.object({
   holderName: z.string(),
   number: z.string(),
   expiryMonth: z.string(),
   expiryYear: z.string(),
   ccv: z.string(),
});

export type TClientRequest = z.infer<typeof ZCardsRequest>;
