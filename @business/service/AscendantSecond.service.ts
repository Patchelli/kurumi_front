import {
   TAscendantSecondRequest,
   TAscendantSecondRequestPagination,
} from "@business/dto/request/ascendantsecond.request";
import {
   TAscendantSecondPaginatedResponse,
   TAscendantSecondResponse,
} from "@dtos/response/ascendantsecond.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TAscendantSecondRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "AscendantSecond/save_ascendant_second",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TAscendantSecondRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "AscendantSecond/update_ascendant_second",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `AscendantSecond/delete_ascendant_second?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TAscendantSecondResponse | null> {
   return clientRequest<TAscendantSecondResponse | null>({
      url: `AscendantSecond/find_ascendant_second?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TAscendantSecondRequestPagination
): Promise<TPaginatedResult<TAscendantSecondPaginatedResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
      aliveStatus: pageParams.aliveStatus?.toString() || "",
   });
   return clientRequest<TPaginatedResult<TAscendantSecondPaginatedResponse>>({
      url: `AscendantSecond/find_all_ascendant_second_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByStatus(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `AscendantSecond/any_ascendant_second?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const ascendantsecondService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   anyByStatus,
};
