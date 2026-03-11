import z from "zod";
import { ESpotStatus } from "@business/enum/ESpotStatus";

export const ZSpotsPaginationRequest = z.object({
  pageSize: z.number().min(1),
  pageNumber: z.number().min(1),

  name: z.string().optional(),
  slug: z.string().optional(),
  status: z.nativeEnum(ESpotStatus).optional(),
  publisherProfileId: z.number().optional(),
  hasAddress: z.boolean().optional(),

  orderBy: z
    .enum([
      "name",
      "slug",
      "totalScans",
      "uniqueScans",
      "locationType",
      "country",
      "state",
      "city",
      "neighborhood",
      "lastScannedAt",
      "status",
    ])
    .optional(),

  orderDirection: z.enum(["asc", "desc"]).optional(),
});

export type TSpotsPaginationRequest = z.infer<
  typeof ZSpotsPaginationRequest
>;
