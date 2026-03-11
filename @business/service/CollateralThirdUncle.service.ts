import { TCollateralThirdUncleRequest, TCollateralThirdUncleRequestPagination } from "@business/dto/request/collateralthirduncle.request";
import { TCollateralThirdUncleResponse } from "@business/dto/response/collateralthirduncle.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TCollateralThirdUncleRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralThirdUncle/save_collateral_third_uncle",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TCollateralThirdUncleRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralThirdUncle/update_collateral_third_uncle",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralThirdUncle/delete_collateral_third_uncle?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(
   id: number
): Promise<TCollateralThirdUncleResponse | null> {
   return clientRequest<TCollateralThirdUncleResponse | null>({
      url: `CollateralThirdUncle/find_collateral_third_uncle?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TCollateralThirdUncleRequestPagination
): Promise<TPaginatedResult<TCollateralThirdUncleResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
   });
   return clientRequest<TPaginatedResult<TCollateralThirdUncleResponse>>({
      url: `CollateralThirdUncle/find_all_collateral_third_uncle_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralThirdUncle/any_collateral_third_uncle_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const collateralthirduncleService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   anyByReview,
};
