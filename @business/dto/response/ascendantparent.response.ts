import { EParent } from "@business/enum/EParent";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { EAscendantStatus } from "@business/enum/EAscendantStatus";
import { TUnionAscendantParentResponse } from "./unionAscendantParent.response";

export type TAscendantParentResponse = {
   id: number;
   name: string;
   parentType?: EParent;
   maritalStatus?: EMaritalStatus;
   stableUnion?: boolean;
   ascendantStatus?: EAscendantStatus;
   notes?: string;
   idReview: number;
   unionAscendantParent?: TUnionAscendantParentResponse;
};
