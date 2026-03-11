import { EGoodsType } from "@business/enum/EGoodsType";
import { ZPageParams } from "@business/dto/common.types";
import z from "zod";

export const ZDonationRequest = z.object({
  id: z.number().optional(),
  donationDate: z.string().optional(),
  donationValue: z.number().optional(),
  donationDescription: z.string().optional(),
  goodsType: z.nativeEnum(EGoodsType).optional(),
  donationPrivate: z.boolean().optional(), // avaliar com rafael, nao tem no figma e no sistema nao consigo acessar essa tela...
  idHeir: z.number().optional(),
  referenceHeir: z.string().optional(),

  idReview: z.number(),
});

export const ZDonationPaginationRequest = ZPageParams.extend({
  idReview: z.number(),
});

export type TDonationRequest = z.infer<typeof ZDonationRequest>;
export type TDonationPaginationRequest = z.infer<typeof ZDonationPaginationRequest>;
