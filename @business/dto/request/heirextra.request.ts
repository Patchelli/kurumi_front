import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import z from "zod";

export const ZHeirExtraRequest = z.object({
   id: z.number().optional(),
   fullName: z.string().optional(),
   maritalStatus: z.nativeEnum(EMaritalStatus).optional(),
   stableUnion: z.boolean().optional(),
   notes: z.string().optional(),
   idReview: z.number(),
});

export type THeirExtraRequest = z.infer<typeof ZHeirExtraRequest>;
