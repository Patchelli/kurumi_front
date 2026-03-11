import { TDescendantThirdPaginationRequest, TDescendantThirdRequest } from "@business/dto/request/descendantthird.request";
import { TDescendantThirdResponse } from "@business/dto/response/descendantthird.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TDescendantThirdRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "DescendantThird/save_descendant",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TDescendantThirdRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "DescendantThird/update_descendant",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `DescendantThird/delete_descendant?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TDescendantThirdResponse | null> {
   return clientRequest<TDescendantThirdResponse | null>({
      url: `DescendantThird/find_descendant?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TDescendantThirdPaginationRequest
): Promise<TPaginatedResult<TDescendantThirdResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TDescendantThirdResponse>>({
      url: `DescendantThird/find_all_descendants_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findByReview(
   idReview: number
): Promise<TDescendantThirdResponse[]> {
   return clientRequest<TDescendantThirdResponse[]>({
      url: `DescendantThird/find_all_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByStatus(idReview: number, status: string): Promise<boolean> {
   return clientRequest<boolean>({
      url: `DescendantThird/any_descendant_by_status?idReview=${idReview}&status=${status}`,
      method: "get",
      sucessAlert: false,
   });
}

export const descendantthirdService = {
   save,
   update,
   remove,
   findBy,
   findByReview,
   findAllPaginated,
   anyByStatus,
};
