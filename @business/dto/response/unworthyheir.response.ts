import { EUnworthyType } from "@business/enum/EUnworthyType";

export type TUnworthyHeirResponse = {
   id: number;
   unworthyType?: EUnworthyType;
   referenceHeir?: string;
   heirName?: string;
   legateeName?: string;
   hasTestamentSubstitute?: boolean;
   substituteName?: string;
   hasDescendant?: boolean;
   descendantName?: string;
   isDescendantSubstitute?: boolean;
   notes?: string;
   idHeir?: number;
   idReview: number;
};
