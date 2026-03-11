import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { TUnionResponse } from "./union.response";

export type TDescendantResponse = {
   id: number;
   descendantStatus: EAliveStatus;
   fullName: string;
   hasDescendant?: boolean;
   maritalStatus?: EMaritalStatus;
   stableUnion?: boolean;
   notes?: string;
   idParentsDescendant?: number;
   idUnion?: number;
   idReview?: number;
   unionResponse?: TUnionResponse;
};
