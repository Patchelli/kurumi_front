import { TUnionRequest } from "@business/dto/request/union.request";
import { TUnionResponse } from "@dtos/response/union.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPaginatedResult } from "@business/dto/common.types";

async function save(data: TUnionRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Union/save_union",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TUnionRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Union/update_union",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Union/delete_union?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function deletePrevious(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Union/delete_previous_union_by_review?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TUnionResponse> {
   return clientRequest<TUnionResponse>({
      url: `Union/find_by_id?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findByReview(idReview: number): Promise<TUnionResponse[]> {
   return clientRequest<TUnionResponse[]>({
      url: `Union/find_all_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   reviewId: number
): Promise<TPaginatedResult<TUnionResponse>> {
   return clientRequest<TPaginatedResult<TUnionResponse>>({
      url: `Union/find_all_by_review_with_pagination?reviewId=${reviewId}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findStep3ByReview(reviewId: number): Promise<TUnionResponse> {
   return clientRequest<TUnionResponse>({
      url: `Union/find_step3_by_review?reviewId=${reviewId}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findStep4ByReview(reviewId: number): Promise<TUnionResponse> {
   return clientRequest<TUnionResponse>({
      url: `Union/find_step4_by_review?reviewId=${reviewId}`,
      method: "get",
      sucessAlert: false,
   });
}

export const unionService = {
   save,
   update,
   remove,
   deletePrevious,
   findBy,
   findByReview,
   findAllPaginated,
   findStep3ByReview,
   findStep4ByReview,
};
