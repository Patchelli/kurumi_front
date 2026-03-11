import { EGravameType } from "@business/enum/EGravameType";
import { EGoodsType } from "@business/enum/EGoodsType";
import { EReceivingType } from "@business/enum/EReceivingType";
import z, { set } from "zod";
import { EAcquisitionType } from "@business/enum/EAcquisitionType";
import { EExcludedGoodsType } from "@business/enum/EExcludedGoodsType";
import { ZDebtsRequest } from "@business/dto/request/debts.request";
import { ZGoodsPropertyRequest } from "@business/dto/request/goodsProperty.request";
import { ZGoodsVehicleRequest } from "@business/dto/request/goodsVehicle.request";
import { ZGoodsSharesRequest } from "@business/dto/request/goodsShares.request";

export const ZGoodsRequest = z.object({
   id: z.number().optional(),
   goodsType: z.nativeEnum(EGoodsType).optional(),
   receivingType: z.nativeEnum(EReceivingType).optional(),
   hasExcludedGoods: z.boolean().optional(),
   excludedGoodsType: z.nativeEnum(EExcludedGoodsType).optional(),
   aquisitionData: z.string().optional(),
   acquisitionType: z.nativeEnum(EAcquisitionType).optional(),
   hasDebts: z.boolean().optional(),
   goodsValue: z.number().optional(),
   inventoryValue: z.number().optional(),
   gravameType: z.nativeEnum(EGravameType).optional(),
   goodsRestriction: z.string().optional(),
   goodsDescription: z.string().optional(),
   commonEffort: z.boolean().optional(),

   idReview: z.number(),
   property: ZGoodsPropertyRequest.optional(),
   vehicle: ZGoodsVehicleRequest.optional(),
   shares: ZGoodsSharesRequest.optional(),
   debts: z.array(ZDebtsRequest).optional(),
});

export type TGoodsRequest = z.infer<typeof ZGoodsRequest>;
