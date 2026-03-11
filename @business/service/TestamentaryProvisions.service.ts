import { TTestamentaryProvisionsRequest } from "@business/dto/request/testamentaryprovisions.request";
import { TTestamentaryProvisionsResponse } from "@business/dto/response/testamentaryprovisions.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TTestamentaryProvisionsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "TestamentaryProvisions/save_testamentary_provisions",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TTestamentaryProvisionsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "TestamentaryProvisions/update_testamentary_provisions",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `TestamentaryProvisions/delete_testamentary_provisions?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(
   id: number
): Promise<TTestamentaryProvisionsResponse | null> {
   return clientRequest<TTestamentaryProvisionsResponse | null>({
      url: `TestamentaryProvisions/find_by_id?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<TTestamentaryProvisionsResponse[]> {
   return clientRequest<TTestamentaryProvisionsResponse[]>({
      url: "TestamentaryProvisions/find_all_testamentary_provisions",
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TPageParams
): Promise<TPaginatedResult<TTestamentaryProvisionsResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TTestamentaryProvisionsResponse>>({
      url: `TestamentaryProvisions/find_all_testamentary_provisions_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllByReview(
   idReview: number
): Promise<TTestamentaryProvisionsResponse[]> {
   return clientRequest<TTestamentaryProvisionsResponse[]>({
      url: `TestamentaryProvisions/find_all_testamentary_provisions_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `TestamentaryProvisions/any_testamentary_provisions_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const testamentaryprovisionsService = {
   save,
   update,
   remove,
   findBy,
   findAll,
   findAllPaginated,
   findAllByReview,
   anyByReview,
};
