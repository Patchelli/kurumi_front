import { EUnworthyType } from "@business/enum/EUnworthyType";
import z from "zod";
import { ZPageParams } from "../common.types";

export const ZUnworthyHeirRequest = z.object({
   id: z.number().optional(),
   unworthyType: z.nativeEnum(EUnworthyType).optional(),
   referenceHeir: z.string().optional(),
   liveStatusHeir: z.number().optional(),
   legaateeName: z.string().optional(),
   hasTestamentSubstitute: z.boolean().optional(),
   substituteName: z.string().optional(),
   hasDescendant: z.boolean().optional(),
   descendantName: z.string().optional(),
   isDescendantSubstitute: z.boolean().optional(),
   notes: z.string().optional(),
   idHeir: z.number().optional(),
   idReview: z.number(),
});

export const ZUnworthyHeirPaginationRequest = ZPageParams.extend({
   idReview: z.number(),
});

export type TUnworthyHeirRequest = z.infer<typeof ZUnworthyHeirRequest>;
export type TUnworthyHeirPaginationRequest = z.infer<typeof ZUnworthyHeirPaginationRequest>;