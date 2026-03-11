import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZDescendantRequest = z.object({
   id: z.number().optional(),
   descendantStatus: z.nativeEnum(EAliveStatus),
   fullName: z.string().optional(),
   hasDescendant: z.boolean().optional(),
   maritalStatus: z.nativeEnum(EMaritalStatus).optional(),
   stableUnion: z.boolean().optional(),
   notes: z.string().optional(),
   idUnion: z.number().optional(),
   idReview: z.number(),
});

export const ZDescendantPaginationRequest = ZPageParams.extend({
   idReview: z.number(),
});

export type TDescendantRequest = z.infer<typeof ZDescendantRequest>;
export type TDescendantPaginationRequest = z.infer<typeof ZDescendantPaginationRequest>;