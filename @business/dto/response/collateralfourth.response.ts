import { EParent } from "@business/enum/EParent";

export type TCollateralFourthResponse = {
   id: number;
   name?: string;
   alive?: boolean;
   parentType: EParent;
   notes?: string;
   idReview: number;
};
