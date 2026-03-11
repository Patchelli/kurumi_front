import z from "zod";
import { ZPageParams } from "../common.types";
import { ETableReference } from "@business/enum/ETableReference";

export const ZTestamentaryHeirRequest = z.object({
   id: z.number().optional(),
   testamentaryHeirName: z.string().optional().nullable(),
   hasTestamentSubstitute: z.boolean().optional(),
   substituteName: z.string().optional(),
   notes: z.string().optional(),
   idReview: z.number(),
   idHeir: z.number().optional().nullable(),
   referenceTable: z.nativeEnum(ETableReference).optional(),
});

export const ZTestamentaryHeirPaginationRequest = ZPageParams.extend({
   idReview: z.number(),
});

export type TTestamentaryHeirRequest = z.infer<typeof ZTestamentaryHeirRequest>;
export type TTestamentaryHeirPaginationRequest = z.infer<
   typeof ZTestamentaryHeirPaginationRequest
>;
