import { THeirExtraRequest } from "@business/dto/request/heirextra.request";
import { THeirExtraResponse } from "@business/dto/response/heirextra.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: THeirExtraRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "HeirExtra/save_heir_extra",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: THeirExtraRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "HeirExtra/update_heir_extra",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `HeirExtra/delete_heir_extra?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<THeirExtraResponse | null> {
   return clientRequest<THeirExtraResponse | null>({
      url: `HeirExtra/find_by_id?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<THeirExtraResponse[]> {
   return clientRequest<THeirExtraResponse[]>({
      url: "HeirExtra/find_all_heir_extra",
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TPageParams,
   idReview: number
): Promise<TPaginatedResult<THeirExtraResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: idReview.toString(),
   });
   return clientRequest<TPaginatedResult<THeirExtraResponse>>({
      url: `HeirExtra/find_all_heir_extra_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function getByReview(idReview: number): Promise<THeirExtraResponse[]> {
   return clientRequest<THeirExtraResponse[]>({
      url: `HeirExtra/get_heir_extra_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `HeirExtra/any_heir_extra_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const heirextraService = {
   save,
   update,
   remove,
   findBy,
   getByReview,
   findAll,
   findAllPaginated,
   anyByReview,
};
