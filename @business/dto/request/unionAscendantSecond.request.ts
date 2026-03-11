import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EMarriageRegime } from "@business/enum/EMarriageRegime";
import { z } from "zod";

export const ZUnionAscendantSecondRequest = z.object({
   id: z.number(),
   maritalStatus: z.nativeEnum(EMaritalStatus),
   marriageRegime: z.nativeEnum(EMarriageRegime),
   spousesName: z.string(),
   startDate: z.date(),
   finishDate: z.date(),
   deathDate: z.date(),
   livesInPatrimony: z.boolean(),
   hasSharing: z.boolean(),
});

export type TUnionAscendantSecondRequest = z.infer<
   typeof ZUnionAscendantSecondRequest
>;
