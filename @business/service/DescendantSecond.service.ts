import {
   TDescendantSecondPaginationRequest,
   TDescendantSecondRequest,
} from "@business/dto/request/descendantsecond.request";
import { TDescendantSecondResponse } from "@dtos/response/descendantsecond.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TDescendantSecondRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "DescendantSecond/save_descendant",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TDescendantSecondRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "DescendantSecond/update_descendant",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `DescendantSecond/delete_descendant?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TDescendantSecondResponse | null> {
   return clientRequest<TDescendantSecondResponse | null>({
      url: `DescendantSecond/find_descendant?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TDescendantSecondPaginationRequest
): Promise<TPaginatedResult<TDescendantSecondResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TDescendantSecondResponse>>({
      url: `DescendantSecond/find_all_descendants_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<TDescendantSecondResponse[]> {
   return clientRequest<TDescendantSecondResponse[]>({
      url: "DescendantSecond/find_all_descendants",
      method: "get",
      sucessAlert: false,
   });
}
async function findByReview(
   idReview: number
): Promise<TDescendantSecondResponse[]> {
   return clientRequest<TDescendantSecondResponse[]>({
      url: `DescendantSecond/find_all_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByStatus(idReview: number, status: string): Promise<boolean> {
   return clientRequest<boolean>({
      url: `DescendantSecond/any_descendant_by_status?idReview=${idReview}&status=${status}`,
      method: "get",
      sucessAlert: false,
   });
}

export const descendantsecondService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   findAll,
   findByReview,
   anyByStatus,
};
