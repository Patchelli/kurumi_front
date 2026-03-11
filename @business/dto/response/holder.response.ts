import { ECountry } from "@business/enum/ECountry";
import { ENationality } from "@business/enum/ENationality";
import { EOrdinaryFormTestament } from "@business/enum/EOrdinaryFormTestament";
import { TAddressHolderResponse } from "./addressHolder.response";

export type THolderResponse = {
   id: number;
   name?: string;
   ordinaryFormTestament?: EOrdinaryFormTestament;
   country?: ECountry;
   registryBook?: string;
   nationalityOfHolder?: ENationality;
   holderDocument?: string;
   career?: string;
   isAlive?: boolean;
   hasTestament?: boolean;
   birthDate?: string;
   deathDate?: string;
   courtCaseNumber?: string;
   courthouse?: string;
   notes?: string;
   idProcess?: number;
   holderAddressResponse?: TAddressHolderResponse;
};
