import { ECountry } from "@business/enum/ECountry";
import { ENationality } from "@business/enum/ENationality";
import { EOrdinaryFormTestament } from "@business/enum/EOrdinaryFormTestament";
import { EStatesHolder } from "@business/enum/EStates";
import z from "zod";

export const ZHolderRequest = z.object({
  id: z.number().optional(),
  name: z.string().optional(),
  ordinaryFormTestament: z.nativeEnum(EOrdinaryFormTestament).optional(),
  country: z.nativeEnum(ECountry).optional(),
  registryBook: z.string().optional(),
  nationalityOfHolder: z.nativeEnum(ENationality).optional(),
  holderDocument: z.string().optional(),
  career: z.string().optional(),
  isAlive: z.boolean().optional(),
  hasTestament: z.boolean().optional(),
  birthDate: z.string().optional(),
  deathDate: z.string().optional(),
  courtCaseNumber: z.string().optional(),
  courthouse: z.string().optional(),
  notes: z.string().optional(),

  idProcess: z.number().optional(),
  holderAddressRequest: z
    .object({
      id: z.number().optional(),
      street: z.string().optional(),
      number: z.string().optional(),
      complement: z.string().optional(),
      city: z.string().optional(),
      state: z.nativeEnum(EStatesHolder).optional(),
      zipCode: z.string().optional(),
      countryAddress: z.string().optional(),
      otherCountryState: z.string().optional(),
      idHolder: z.number().optional(),
    })
    .optional(),
});

export type THolderRequest = z.infer<typeof ZHolderRequest>;
