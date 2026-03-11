import { EStep } from "@business/enum/EStep";
import z from "zod";

export const ZStepRequest = z.object({
   reviewId: z.number(),
   description: z.string().optional(),
   stepStage: z.nativeEnum(EStep),
   subStage: z.number(),
   extraData: z.string().optional(),
});

export type TStepRequest = z.infer<typeof ZStepRequest>;
