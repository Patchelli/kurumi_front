import {
   TUnworthyHeirPaginationRequest,
   TUnworthyHeirRequest,
} from "@business/dto/request/unworthyheir.request";
import { TUnworthyHeirResponse } from "@business/dto/response/unworthyheir.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TUnworthyHeirRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "UnworthyHeir/save_unworthy_heir",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TUnworthyHeirRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "UnworthyHeir/update_unworthy_heir",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `UnworthyHeir/delete_unworthy_heir?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TUnworthyHeirResponse | null> {
   return clientRequest<TUnworthyHeirResponse | null>({
      url: `UnworthyHeir/find_unworthy_heir_by_id?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TUnworthyHeirPaginationRequest
): Promise<TPaginatedResult<TUnworthyHeirResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
   });
   return clientRequest<TPaginatedResult<TUnworthyHeirResponse>>({
      url: `UnworthyHeir/find_all_unworthy_heir_with_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `UnworthyHeir/any_unworthy_heir_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllByReview(
   idReview: number
): Promise<TUnworthyHeirResponse[]> {
   return clientRequest<TUnworthyHeirResponse[]>({
      url: `UnworthyHeir/find_all_unworthy_heir_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const unworthyheirService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   findAllByReview,
   anyByReview,
};
