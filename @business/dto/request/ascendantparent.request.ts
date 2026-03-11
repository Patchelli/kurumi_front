import z from "zod";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EAscendantStatus } from "@business/enum/EAscendantStatus";
import { EParent } from "@business/enum/EParent";
import { ZUnionAscendantParentRequest } from "./unionAscendantParent.request";
import { ZPageParams } from "../common.types";
import { EAliveStatus } from "@business/enum/EAliveStatus";

export const ZAscendantParentRequest = z.object({
  id: z.number().optional(),
  name: z.string(),
  parentType: z.nativeEnum(EParent).optional(),
  maritalStatus: z.nativeEnum(EMaritalStatus).optional().nullable(),
  stableUnion: z.boolean().optional(),
  ascendantStatus: z.nativeEnum(EAscendantStatus).optional(),
  notes: z.string().optional(),
  idReview: z.number(),
  unionAscendantParent: ZUnionAscendantParentRequest.optional(),
});

export const ZAscendantParentRequestPagination = ZPageParams.extend({
  idReview: z.number(),
  aliveStatus: z.nativeEnum(EAliveStatus).optional(),
});

export type TAscendantParentRequest = z.infer<typeof ZAscendantParentRequest>;
export type TAscendantParentRequestPagination = z.infer<
  typeof ZAscendantParentRequestPagination
>;
