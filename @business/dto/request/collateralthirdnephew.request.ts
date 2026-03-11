import { EAliveStatus } from "@business/enum/EAliveStatus";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZCollateralThirdNephewRequest = z.object({
   id: z.number().optional(),
   name: z.string().optional(),
   alive: z.boolean().optional(),
   idCollateralSecond: z.number().optional(),
   notes: z.string().optional(),
});

export const ZCollateralThirdNephewRequestPagination = ZPageParams.extend({
   idReview: z.number(),
});

export type TCollateralThirdNephewRequest = z.infer<
   typeof ZCollateralThirdNephewRequest
>;
export type TCollateralThirdNephewRequestPagination = z.infer<
   typeof ZCollateralThirdNephewRequestPagination
>;
