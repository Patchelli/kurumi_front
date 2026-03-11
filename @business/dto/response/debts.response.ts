export type TDebtsResponse = {
   id: number;
   creditorName?: string;
   amount?: number;
   amountToPay?: number;
   debtType?: string;
   aquisitionDate?: string;
   debtRecurrence?: string;
   debtDescription?: string;
   commonBenefit?: boolean;
   idGoods?: number;
   idReview: number;
};
