import { EDisposesOfAssets } from "@business/enum/EDisposesOfAssets";
import { EDispositionTheProperty } from "@business/enum/EDispositionTheProperty";
import z from "zod";

export const ZTestamentaryProvisionsRequest = z.object({
   id: z.number().optional(),
   disposesOfAssets: z.nativeEnum(EDisposesOfAssets).optional(),
   testamentaryPercentage: z.number().optional(),
   valueOfAssetsWill: z.string().or(z.number()).optional(),
   observation: z.string().optional(),
   referenceTable: z.string().optional(),
   assetDisposition: z.nativeEnum(EDispositionTheProperty).optional(),
   idHeir: z.number().optional(),
   idReview: z.number(),
   idGoods: z.number().optional(),
});

export type TTestamentaryProvisionsRequest = z.infer<
   typeof ZTestamentaryProvisionsRequest
>;
