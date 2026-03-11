import { EFamiliarType } from "@business/enum/EFamiliarType";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EParent } from "@business/enum/EParent";
import z from "zod";
import { ZUnionAscendantSecondRequest } from "./unionAscendantSecond.request";
import { ZPageParams } from "../common.types";
import { EAliveStatus } from "@business/enum/EAliveStatus";

export const ZAscendantSecondRequest = z.object({
  id: z.number().optional(),
  name: z.string(),
  parentType: z.nativeEnum(EParent).optional(),
  familiarType: z.nativeEnum(EFamiliarType),
  maritalStatus: z.nativeEnum(EMaritalStatus).optional(),
  stableUnion: z.boolean().optional(),
  alive: z.boolean(),
  notes: z.string().optional(),
  idReview: z.number(),
  unionAscendantSecond: ZUnionAscendantSecondRequest.optional(),
});

export const ZAscendantSecondRequestPagination = ZPageParams.extend({
  idReview: z.number(),
  aliveStatus: z.nativeEnum(EAliveStatus).optional(),
});

export type TAscendantSecondRequest = z.infer<typeof ZAscendantSecondRequest>;
export type TAscendantSecondRequestPagination = z.infer<
  typeof ZAscendantSecondRequestPagination
>;
