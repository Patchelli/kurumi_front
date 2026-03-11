import { ENationality } from "@business/enum/ENationality";
import { fields } from "@src/extensions/messages";
import { z } from "zod";

export const ZUserRequest = z.object({
  id: z.string().optional(),
  name: z.string(),
  email: z.string(),
  personalData: z.object({
    nationality: z.nativeEnum(ENationality),
    cellPhone: z.string().optional(),
    phone: z.string().optional(),
    document: z.string().min(11, { message: fields.min(11) }),
    birthDate: z.string().optional(),
  }),
});

export type TUserRequest = z.infer<typeof ZUserRequest>;
