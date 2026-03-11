import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EFamiliarType } from "@business/enum/EFamiliarType";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZCollateralSecondRequest = z.object({
   id: z.number().optional(),
   name: z.string().optional(),
   collateralStatus: z.nativeEnum(EAliveStatus).optional(),
   familiarType: z.nativeEnum(EFamiliarType).optional(),
   maritalStatus: z.nativeEnum(EMaritalStatus).optional(),
   stableUnion: z.boolean().optional(),
   notes: z.string().optional(),
   idReview: z.number(),
});

export const ZCollateralSecondRequestPagination = ZPageParams.extend({
   idReview: z.number(),
   aliveStatus: z.nativeEnum(EAliveStatus).optional(),
});

export type TCollateralSecondRequest = z.infer<typeof ZCollateralSecondRequest>;
export type TCollateralSecondRequestPagination = z.infer<
   typeof ZCollateralSecondRequestPagination
>;
