import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZDescendantSecondRequest = z.object({
   id: z.number().optional(),
   descendantSecondStatus: z.nativeEnum(EAliveStatus),
   heirName: z.string().optional(),
   hasDescendant: z.boolean().optional(),
   maritalStatus: z.nativeEnum(EMaritalStatus).optional(),
   stableUnion: z.boolean().optional(),
   notes: z.string().optional(),
   idDescendant: z.number().optional(),
   idReview: z.number(),
});

export const ZDescendantSecondPaginationRequest = ZPageParams.extend({
   idReview: z.number(),
});

export type TDescendantSecondRequest = z.infer<typeof ZDescendantSecondRequest>;
export type TDescendantSecondPaginationRequest = z.infer<typeof ZDescendantSecondPaginationRequest>;