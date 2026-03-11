import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EMarriageRegime } from "@business/enum/EMarriageRegime";

export type TUnionAscendantParentResponse = {
   id: number;
   maritalStatus: EMaritalStatus;
   marriageRegime?: EMarriageRegime;
   spousesName?: string;
   startDate?: string;
   finishDate?: string;
   deathDate?: string;
   livesInPatrimony?: boolean;
   hasSharing?: boolean;
};
