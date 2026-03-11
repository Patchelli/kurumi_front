import {
  TPlanDetailCouponRequest,
  TPlanDetailGenerateCouponRequest,
  TPlanDetailRequest,
} from "@business/dto/request/planDetail.request";
import {
  TPlanDetailCouponResponse,
  TPlanDetailRepurchasePixResponse,
  TPlanDetailResponse,
} from "@business/dto/response/planDetail.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function getAllPlans(productId: string): Promise<TPlanDetailResponse[]> {
  return clientRequest<TPlanDetailResponse[]>({
    url: `Plan/find_plan_by_product_id?productId=${productId}`,
    method: "get",
    sucessAlert: false,
    instanceType: "privateGateway",
  });
}
async function repurchaseWithPix(
  request: TPlanDetailRequest
): Promise<TPlanDetailRepurchasePixResponse> {
  return clientRequest<TPlanDetailRepurchasePixResponse>({
    url: `Customer/repurchase_payment_with_pix`,
    method: "post",
    body: request,
    sucessAlert: true,
    instanceType: "privateGateway",
  });
}

async function repurchaseWithCard(
  request: TPlanDetailRequest
): Promise<boolean> {
  return clientRequest<boolean>({
    url: `Customer/repurchase_payment_with_card`,
    method: "post",
    body: request,
    sucessAlert: true,
    instanceType: "privateGateway",
  });
}

async function checkCuponValidate(
  request: TPlanDetailCouponRequest
): Promise<TPlanDetailCouponResponse> {
  return clientRequest<TPlanDetailCouponResponse>({
    url: `Coupon/validate_coupon?Code=${request.code}&ProductId=${request.productId}&PlanId=${request.planId}&BillingType=${request.billingType}`,
    method: "get",
    sucessAlert: false,
    instanceType: "privateGateway",
  });
}
async function generateCoupon(request: TPlanDetailGenerateCouponRequest): Promise<any> {
  return clientRequest<any>({
    url: `Coupon/create_coupons`,
    method: "post",
    body: request,
    sucessAlert: true,
    instanceType: "privateGateway",
  });
}

export const planDetailService = {
  getAllPlans,
  repurchaseWithPix,
  repurchaseWithCard,
  checkCuponValidate,
  generateCoupon,
};
