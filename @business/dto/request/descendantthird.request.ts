import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZDescendantThirdRequest = z.object({
   id: z.number().optional(),
   descendantThirdStatus: z.nativeEnum(EAliveStatus),
   fullName: z.string().optional(),
   maritalStatus: z.nativeEnum(EMaritalStatus).optional(),
   stableUnion: z.boolean().optional(),
   hasDescendant: z.boolean().optional(),
   notes: z.string().optional(),
   descendantHeirName: z.string().optional(),
   idDescendantSecond: z.number().optional(),
   idReview: z.number(),
});

export const ZDescendantThirdPaginationRequest = ZPageParams.extend({
   idReview: z.number(),
});

export type TDescendantThirdRequest = z.infer<typeof ZDescendantThirdRequest>;
export type TDescendantThirdPaginationRequest = z.infer<typeof ZDescendantThirdPaginationRequest>;