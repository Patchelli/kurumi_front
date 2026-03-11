import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EMarriageRegime } from "@business/enum/EMarriageRegime";
import { EUnionStepReference } from "@business/enum/EUnionStepReference";
import z from "zod";

export const ZUnionRequest = z.object({
   id: z.number().optional(),
   unionStepReference: z.nativeEnum(EUnionStepReference),
   maritalStatus: z.nativeEnum(EMaritalStatus),
   idReview: z.number(),
   marriageRegime: z.nativeEnum(EMarriageRegime).optional(),
   spousesName: z.string().optional(),
   startDate: z.string().optional(),
   finishDate: z.string().optional(),
   deathDate: z.string().optional(),
   livesInPatrimony: z.boolean().optional(),
   hasSharing: z.boolean().optional(),
   hasStableUnionContract: z.boolean().optional(),
   summary377STF: z.boolean().optional(),
   hasStableUnion: z.boolean().optional(),
   notes: z.string().optional(),
});

export type TUnionRequest = z.infer<typeof ZUnionRequest>;
