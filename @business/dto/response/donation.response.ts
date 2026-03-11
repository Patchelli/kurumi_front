import { EGoodsType } from "@business/enum/EGoodsType";

export type TDonationResponse = {
   id: number;
   donationDate?: string;
   donationValue: number;
   donationDescription: string;
   goodsType: EGoodsType;
   idHeir?: number | null;
   referenceHeir?: string | null;
   heirName?: string | null;
   idReview: number;
   donationPrivate: boolean;
};
