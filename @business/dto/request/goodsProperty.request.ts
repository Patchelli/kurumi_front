import z from "zod";

export const ZGoodsPropertyRequest = z.object({
   hasPropertyTitle: z.boolean().optional(),
   registrationNumber: z.string().optional(),
   totalArea: z.string().optional(),
   registeredArea: z.string().optional(),
   street: z.string().optional(),
   number: z.string().optional(),
   complement: z.string().optional(),
   city: z.string().optional(),
   state: z.string().optional(),
   zipCode: z.string().optional(),
   registerState: z.string().optional(),
   country: z.string().optional(),
   ufRegister: z.string().optional(),
});

export type TGoodsPropertyRequest = z.infer<typeof ZGoodsPropertyRequest>;
