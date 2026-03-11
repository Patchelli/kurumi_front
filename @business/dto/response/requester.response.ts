import { ECountry } from "@business/enum/ECountry";
import { ENationality } from "@business/enum/ENationality";
import { TAddressResponse } from "./address.response";

export type TRequesterResponse = {
  id?: number;
  name?: string;
  nationality?: ENationality;
  documentNumber?: string;
  birthDate?: string;
  cellPhone?: string;
  phone?: string;
  email?: string;
  country?: ECountry;
  idProcess?: number;
  note?: string;
  addressResponse?: TAddressResponse;
};
