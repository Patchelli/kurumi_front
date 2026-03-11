import { EStates } from "@business/enum/EStates";

export type TAddressResponse = {
  id?: number;
  street?: string;
  number?: string;
  complement?: string;
  city?: string;
  state?: EStates;
  zipCode: string;
  notes?: string;
  countryAddress?: string;
  otherCountryState?: string;
};
