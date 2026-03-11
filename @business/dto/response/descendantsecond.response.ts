import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";

export type TDescendantSecondResponse = {
   id: number;
   descendantSecondStatus: EAliveStatus;
   heirName?: string;
   hasDescendant?: boolean;
   maritalStatus?: EMaritalStatus;
   stableUnion?: boolean;
   notes?: string;
   idDescendant: number;
   fullName?: string;
   idReview: number;
};
