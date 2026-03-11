import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { TDescendantSecondResponse } from "@business/dto/response/descendantsecond.response";

export type TDescendantThirdResponse = {
   id: number;
   descendantThirdStatus: EAliveStatus;
   fullName?: string;
   maritalStatus?: EMaritalStatus;
   stableUnion?: boolean;
   hasDescendant?: boolean;
   notes?: string;
   descendantHeirName?: string;
   idDescendantSecond?: number;
   idReview: number;
   descendantSecond?: TDescendantSecondResponse;
};
