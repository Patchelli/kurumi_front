import { EStates } from "@business/enum/EStates";
import { z } from "zod";

export const ZAddressRequest = z.object({
  id: z.number(),
  street: z.string(),
  number: z.string(),
  complement: z.string().optional(),
  city: z.string(),
  state: z.nativeEnum(EStates).optional(),
  zipCode: z.string(),
  idRequester: z.number(),
  countryAddress: z.string().optional(),
  notes: z.string().optional(),
  otherCountryState: z.string().optional(),
});

export type TAddressRequest = z.infer<typeof ZAddressRequest>;
