import { TDescendantRequest } from "@business/dto/request/descendant.request";
import { TDescendantResponse } from "@dtos/response/descendant.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPaginatedResult } from "@business/dto/common.types";
import { TDescendantPaginationRequest } from "@business/dto/request/descendant.request";
import { EAliveStatus } from "@business/enum/EAliveStatus";

async function save(data: TDescendantRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Descendant/save_descendant",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TDescendantRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Descendant/update_descendant",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Descendant/delete_descendant?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TDescendantResponse | null> {
   return clientRequest<TDescendantResponse | null>({
      url: `Descendant/find_descendant?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TDescendantPaginationRequest
): Promise<TPaginatedResult<TDescendantResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TDescendantResponse>>({
      url: `Descendant/find_all_descendant_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<TDescendantResponse[]> {
   return clientRequest<TDescendantResponse[]>({
      url: "Descendant/find_all_descendant",
      method: "get",
      sucessAlert: false,
   });
}
async function findByReview(idReview: number): Promise<TDescendantResponse[]> {
   return clientRequest<TDescendantResponse[]>({
      url: `Descendant/find_all_descendant_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByStatus(
   idReview: number,
   status: EAliveStatus
): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Descendant/any_descendant_by_status?idReview=${idReview}&status=${status}`,
      method: "get",
      sucessAlert: false,
   });
}

export const descendantService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   findAll,
   findByReview,
   anyByStatus,
};
