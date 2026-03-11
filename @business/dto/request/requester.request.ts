import { ECountry } from "@business/enum/ECountry";
import { ENationality } from "@business/enum/ENationality";
import { EStates } from "@business/enum/EStates";
import z from "zod";

export const ZRequesterRequest = z.object({
  id: z.number().optional(),
  name: z.string().optional(),
  nationality: z.nativeEnum(ENationality).optional(),
  documentNumber: z.string().optional(),
  birthDate: z.string().optional(),
  cellPhone: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  country: z.nativeEnum(ECountry).optional(),
  idProcess: z.number().optional(),
  note: z.string().optional(),
  addressRequest: z
    .object({
      id: z.number().optional(),
      street: z.string().optional(),
      number: z.string().optional(),
      complement: z.string().optional(),
      city: z.string().optional(),
      state: z.nativeEnum(EStates).optional(),
      zipCode: z.string().optional(),
      countryAddress: z.string().optional(),
      otherCountryState: z.string().optional(),
      idRequester: z.number().optional(),
    })
    .optional(),
});

export type TRequesterRequest = z.infer<typeof ZRequesterRequest>;
