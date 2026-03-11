import {
   TCollateralThirdNephewRequest,
   TCollateralThirdNephewRequestPagination,
} from "@business/dto/request/collateralthirdnephew.request";
import { TCollateralThirdNephewResponse } from "@business/dto/response/collateralthirdnephew.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TCollateralThirdNephewRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralThirdNephew/save_collateral_third_nephew",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TCollateralThirdNephewRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralThirdNephew/update_collateral_third_nephew",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralThirdNephew/delete_collateral_third_nephew?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(
   id: number
): Promise<TCollateralThirdNephewResponse | null> {
   return clientRequest<TCollateralThirdNephewResponse | null>({
      url: `CollateralThirdNephew/find_collateral_third_nephew?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TCollateralThirdNephewRequestPagination
): Promise<TPaginatedResult<TCollateralThirdNephewResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
   });
   return clientRequest<TPaginatedResult<TCollateralThirdNephewResponse>>({
      url: `CollateralThirdNephew/find_all_collateral_third_nephew_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralThirdNephew/any_collateral_third_nephew_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const collateralthirdnephewService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   anyByReview,
};
