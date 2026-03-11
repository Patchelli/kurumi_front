import { EMaritalStatus } from "@business/enum/EMaritalStatus";

export type THeirExtraResponse = {
   id: number;
   fullName?: string;
   maritalStatus?: EMaritalStatus;
   stableUnion?: boolean;
   notes?: string;
   idReview: number;
};
