import { TCollateralSecondRequest, TCollateralSecondRequestPagination } from "@business/dto/request/collateralsecond.request";
import { TCollateralSecondResponse } from "@dtos/response/collateralsecond.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TCollateralSecondRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralSecond/save_collateral_second",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TCollateralSecondRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "CollateralSecond/update_collateral_second",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `CollateralSecond/delete_collateral_second?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TCollateralSecondResponse | null> {
   return clientRequest<TCollateralSecondResponse | null>({
      url: `CollateralSecond/find_collateral_second?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findPreDeads(
   idReview: number
): Promise<TCollateralSecondResponse[]> {
   return clientRequest<TCollateralSecondResponse[]>({
      url: `CollateralSecond/find_collateral_seconds_pre_dead?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TCollateralSecondRequestPagination
): Promise<TPaginatedResult<TCollateralSecondResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
      aliveStatus: pageParams.aliveStatus?.toString() || "",
   });
   return clientRequest<TPaginatedResult<TCollateralSecondResponse>>({
      url: `CollateralSecond/find_all_collateral_seconds_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginatedByStatus(
   pageParams: TPageParams
): Promise<TPaginatedResult<TCollateralSecondResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TCollateralSecondResponse>>({
      url: `CollateralSecond/find_all_collateral_seconds_by_status_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}

export const collateralsecondService = {
   save,
   update,
   remove,
   findBy,
   findPreDeads,
   findAllPaginated,
   findAllPaginatedByStatus,
};
