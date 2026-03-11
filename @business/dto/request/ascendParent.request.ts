import z from "zod";
import { EMaritalStatus } from "@enums/EMaritalStatus";
import { EAscendantStatus } from "@enums/EAscendantStatus";
import { EParent } from "@enums/EParent";
import { ZUnionAscendantParentRequest } from "./unionAscendantParent.request";

export const ZAscendParentRequest = z.object({
  id: z.number(),
  name: z.string(),
  parentType: z.nativeEnum(EParent),
  maritalStatus: z.nativeEnum(EMaritalStatus),
  stableUnion: z.boolean(),
  ascendantStatus: z.nativeEnum(EAscendantStatus),
  notes: z.string(),
  idReview: z.number(),
  unionAscendantParent: ZUnionAscendantParentRequest.optional(),
});

export type TAscendParentRequest = z.infer<typeof ZAscendParentRequest>;
