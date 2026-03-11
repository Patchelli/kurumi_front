import {
   TTestamentaryHeirPaginationRequest,
   TTestamentaryHeirRequest,
} from "@business/dto/request/testamentaryheir.request";
import { TTestamentaryHeirResponse } from "@business/dto/response/testamentaryheir.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TTestamentaryHeirRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "TestamentaryHeir/save_testamentary_heir",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TTestamentaryHeirRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "TestamentaryHeir/update_testamentary_heir",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `TestamentaryHeir/delete_testamentary_heir?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TTestamentaryHeirResponse | null> {
   return clientRequest<TTestamentaryHeirResponse | null>({
      url: `TestamentaryHeir/find_by_id?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<TTestamentaryHeirResponse[]> {
   return clientRequest<TTestamentaryHeirResponse[]>({
      url: "TestamentaryHeir/get_all_testamentary_heirs",
      method: "get",
      sucessAlert: false,
   });
}
async function getAllByReview(
   idReview: number
): Promise<TTestamentaryHeirResponse[]> {
   return clientRequest<TTestamentaryHeirResponse[]>({
      url: `TestamentaryHeir/get_all_testamentary_heirs_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TTestamentaryHeirPaginationRequest
): Promise<TPaginatedResult<TTestamentaryHeirResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
   });
   return clientRequest<TPaginatedResult<TTestamentaryHeirResponse>>({
      url: `TestamentaryHeir/find_all_testamentary_heir_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `TestamentaryHeir/any_testamentary_heir_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const testamentaryheirService = {
   save,
   update,
   remove,
   findBy,
   findAll,
   getAllByReview,
   findAllPaginated,
   anyByReview,
};
