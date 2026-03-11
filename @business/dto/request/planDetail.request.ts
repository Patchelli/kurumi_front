import { ZAddressRequest } from "./address.request";
import z from "zod";

export const ZPlanDetailRequest = z.object({
  integrityKey: z.string(),
  remoteIp: z.string().optional().nullable(),
  planId: z.string(),
  couponCode: z.string().optional().nullable(),
  installmentCount: z.number().optional().nullable(),
  creditCard: z
    .object({
      number: z.string().optional().nullable(),
      expiryMonth: z.string().optional().nullable(),
      expiryYear: z.string().optional().nullable(),
      ccv: z.string().optional().nullable(),
    })
    .optional()
    .nullable(),
  holderInfo: z
    .object({
      name: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      document: z.string().optional().nullable(),
    })
    .optional()
    .nullable(),
});

export const ZPlanDetailCouponRequest = z.object({
  code: z.string().optional().nullable(),
  productId: z.string().optional().nullable(),
  planId: z.string().optional().nullable(),
  billingType: z.string().optional().nullable(),
});

export const ZPlanDetailGenerateCouponRequest = z.object({
  quantityOfCoupons: z.number().optional().nullable(),
  discountValue: z.number().optional().nullable(),
  expireDate: z.string().optional().nullable(),
  productId: z.string().optional().nullable(),
});
export type TPlanDetailRequest = z.infer<typeof ZPlanDetailRequest>;

export type TPlanDetailCouponRequest = z.infer<typeof ZPlanDetailCouponRequest>;
export type TPlanDetailGenerateCouponRequest = z.infer<typeof ZPlanDetailGenerateCouponRequest>;