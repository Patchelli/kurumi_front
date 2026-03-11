import { ZAddressRequest } from "./address.request";
import z from "zod";

export const ZCompanyRequest = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  document: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  address: ZAddressRequest.optional(),
});

export type TCompanyRequest = z.infer<typeof ZCompanyRequest>;
