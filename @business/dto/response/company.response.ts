import { TAddressResponse } from "./address.response";
import { TPlanResponse } from "./plan.response";

export type TCompanyResponse = {
   id: string;
   name: string;
   document: string;
   email: string;
   phone: string;
   address: TAddressResponse;
   plan: TPlanResponse;
};

export type TCompanyBalanceResponse = {
   premiumBalance: number;
   usedBalance: number;
};
