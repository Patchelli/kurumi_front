import { EParent } from "@business/enum/EParent";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZCollateralFourthRequest = z.object({
   id: z.number().optional(),
   name: z.string().optional(),
   alive: z.boolean().optional(),
   parentType: z.nativeEnum(EParent).optional(),
   notes: z.string().optional(),
   idReview: z.number(),
});

export const ZCollateralFourthRequestPagination = ZPageParams.extend({
   idReview: z.number(),
});

export type TCollateralFourthRequestPagination = z.infer<
   typeof ZCollateralFourthRequestPagination
>;

export type TCollateralFourthRequest = z.infer<typeof ZCollateralFourthRequest>;
