import { TDebtsRequest } from "@business/dto/request/debts.request";
import { TDebtsResponse } from "@business/dto/response/debts.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TDebtsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Debts/save_debts",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TDebtsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Debts/update_debts",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Debts/delete_debts?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TDebtsResponse | null> {
   return clientRequest<TDebtsResponse | null>({
      url: `Debts/find_debts?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(idReview: number): Promise<TDebtsResponse[]> {
   return clientRequest<TDebtsResponse[]>({
      url: "Debts/find_all_debts?idReview=" + idReview,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TPageParams,
   idReview: number
): Promise<TPaginatedResult<TDebtsResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TDebtsResponse>>({
      url: `Debts/find_all_debts_pagination?IdReview=${idReview}&${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function validate(data: TDebtsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Debts/validate_debt",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Debts/any_debts_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const debtsService = {
   save,
   update,
   validate,
   remove,
   findBy,
   findAll,
   findAllPaginated,
   anyByReview,
};
