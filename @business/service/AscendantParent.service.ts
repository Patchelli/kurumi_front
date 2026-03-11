import {
   TAscendantParentRequest,
   TAscendantParentRequestPagination,
} from "@business/dto/request/ascendantparent.request";
import { TAscendantParentResponse } from "@dtos/response/ascendantparent.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TAscendantParentRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "AscendantParent/save_ascendant_parent",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TAscendantParentRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "AscendantParent/update_ascendant_parent",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `AscendantParent/delete_ascendant_parent?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TAscendantParentResponse | null> {
   return clientRequest<TAscendantParentResponse | null>({
      url: `AscendantParent/find_ascendant_parent?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TAscendantParentRequestPagination
): Promise<TPaginatedResult<TAscendantParentResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
      aliveStatus: pageParams.aliveStatus?.toString() || "",
   });
   return clientRequest<TPaginatedResult<TAscendantParentResponse>>({
      url: `AscendantParent/find_all_ascendant_parent_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginatedByType(
   pageParams: TAscendantParentRequestPagination
): Promise<TPaginatedResult<TAscendantParentResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
      aliveStatus: pageParams.aliveStatus?.toString() || "",
   });
   return clientRequest<TPaginatedResult<TAscendantParentResponse>>({
      url: `AscendantParent/find_all_ascendant_parent_by_type_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByStatus(idReview: number, status: string): Promise<boolean> {
   return clientRequest<boolean>({
      url: `AscendantParent/any_ascendant_parent_by_status?reviewId=${idReview}&status=${status}`,
      method: "get",
      sucessAlert: false,
   });
}

export const ascendantParentService = {
   save,
   update,
   remove,
   findBy,
   findAllPaginated,
   findAllPaginatedByType,
   anyByStatus,
};
