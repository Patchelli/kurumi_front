import { z } from "zod";

export const ZGoodsSharesRequest = z.object({
   legalEntityName: z.string().optional(),
   legalEntityDocument: z.string().optional(),
   sharesAmount: z.number().optional(),
   sUFregister: z.string().optional(),
   companyName: z.string().optional(),
   immobileState: z.string().optional(),
});

export type TGoodsSharesRequest = z.infer<typeof ZGoodsSharesRequest>;
