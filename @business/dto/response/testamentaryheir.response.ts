import { ETableReference } from "@business/enum/ETableReference";

export type TTestamentaryHeirResponse = {
   id: number;
   testamentaryHeirName?: string;
   hasTestamentSubstitute?: boolean;
   substituteName?: string;
   notes?: string;
   idReview: number;
   idHeir?: number;
   referenceTable?: ETableReference;
};
