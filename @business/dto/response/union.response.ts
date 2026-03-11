import { EUnionStepReference } from "@business/enum/EUnionStepReference";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EMarriageRegime } from "@business/enum/EMarriageRegime";

export type TUnionResponse = {
   id: number;
   unionStepReference: EUnionStepReference;
   maritalStatus: EMaritalStatus;
   marriageRegime?: EMarriageRegime;
   spousesName?: string;
   startDate?: string;
   finishDate?: string;
   deathDate?: string;
   livesInPatrimony?: boolean;
   hasSharing?: boolean;
   hasStableUnionContract?: boolean;
   notes?: string;
   summary377STF?: boolean;
   hasStableUnion?: boolean;
   idReview: number;
};
