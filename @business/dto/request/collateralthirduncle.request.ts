import z from "zod";
import { ZPageParams } from "../common.types";

export const ZCollateralThirdUncleRequest = z.object({
   id: z.number().optional(),
   name: z.string().optional(),
   alive: z.boolean().optional(),
   notes: z.string().optional(),
   idReview: z.number(),
});

export const ZCollateralThirdUncleRequestPagination = ZPageParams.extend({
   idReview: z.number(),
});

export type TCollateralThirdUncleRequestPagination = z.infer<
   typeof ZCollateralThirdUncleRequestPagination
>;
export type TCollateralThirdUncleRequest = z.infer<
   typeof ZCollateralThirdUncleRequest
>;
