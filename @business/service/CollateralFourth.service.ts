import { TCollateralFourthRequest, TCollateralFourthRequestPagination } from "@business/dto/request/collateralfourth.request";
import { TCollateralFourthResponse } from "@dtos/response/collateralfourth.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TCollateralFourthRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralFourth/save_collateral_fourth",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TCollateralFourthRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralFourth/update_collateral_fourth",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralFourth/delete_collateral_fourth?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TCollateralFourthResponse | null> {
   return clientRequest<TCollateralFourthResponse | null>({
      url: `CollateralFourth/find_collateral_fourth?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TCollateralFourthRequestPagination
): Promise<TPaginatedResult<TCollateralFourthResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
   });
   return clientRequest<TPaginatedResult<TCollateralFourthResponse>>({
      url: `CollateralFourth/find_all_collateral_fourth_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralFourth/any_collateral_fourth_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const collateralfourthService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   anyByReview,
};
