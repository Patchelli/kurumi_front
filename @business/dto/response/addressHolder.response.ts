import { EStatesHolder } from "@business/enum/EStates";

export type TAddressHolderResponse = {
   id?: number;
   street?: string;
   number?: string;
   complement?: string;
   city?: string;
   state?: EStatesHolder;
   zipCode: string;
   notes?: string;
   countryAddress?: string;
   otherCountryState?: string;
};
