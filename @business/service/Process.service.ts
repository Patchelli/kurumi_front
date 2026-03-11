import {
   TProcessPaginationRequest,
   TProcessRequest,
} from "@business/dto/request/process.request";
import {
   TProcessResponse,
   TProcessWithOneReviewResponse,
   TProcessAndRequestersResponse,
   TProcessAfterSaveResponse,
   TAnalysisResponse,
} from "@business/dto/response/process.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";
import { EProcessStatus } from "@business/enum/EProcessStatus";

async function save(
   data: TProcessRequest
): Promise<TProcessAfterSaveResponse | null> {
   return clientRequest<TProcessAfterSaveResponse | null>({
      url: "Process/save_process",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TProcessRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Process/update_process",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function findAllPaginated(
   pageParams: TPageParams
): Promise<TPaginatedResult<TProcessResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TProcessResponse>>({
      url: `Process/find_all_process?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllFiltered(
   pageParams: TProcessPaginationRequest
): Promise<TPaginatedResult<TProcessResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      ProcessNumber: pageParams.processNumber ?? "",
      Status: pageParams.status?.toString() ?? "",
      TextParam: pageParams.textParam ?? "",
   });
   return clientRequest<TPaginatedResult<TProcessResponse>>({
      url: `Process/find_all_process_filtered?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findProcessRequesters(
   id: number
): Promise<TProcessAndRequestersResponse | null> {
   return clientRequest<TProcessAndRequestersResponse | null>({
      url: `Process/find_process_requesters?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function generateAnalysis(
   idProcess: number,
   idReview: number
): Promise<TAnalysisResponse | null> {
   return clientRequest<TAnalysisResponse | null>({
      url: `Process/generate_analysis_by_review?idProcess=${idProcess}&idReview=${idReview}`,
      method: "patch",
      sucessAlert: false,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Process/delete_process?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function removeAllEntities(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Process/delete_all_entities_process?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findAllEntitiesByReview(
   idProcess: number,
   idReview: number
): Promise<TProcessWithOneReviewResponse | null> {
   return clientRequest<TProcessWithOneReviewResponse | null>({
      url: `Process/find_all_entities_by_review?idProcess=${idProcess}&idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllReviewsByProcess(
   idProcess: number
): Promise<TProcessResponse | null> {
   return clientRequest<TProcessResponse | null>({
      url: `Process/find_all_reviews_by_process?idProcess=${idProcess}`,
      method: "get",
      sucessAlert: false,
   });
}
async function changeStatus(
   idProcess: number,
   status: EProcessStatus
): Promise<TProcessResponse | null> {
   return clientRequest<TProcessResponse | null>({
      url: `Process/change_status_process?idProcess=${idProcess}&status=${status}`,
      method: "patch",
      sucessAlert: true,
   });
}

export const processService = {
   save,
   update,
   generateAnalysis,
   remove,
   removeAllEntities,
   findProcessRequesters,
   findAllPaginated,
   findAllFiltered,
   findAllEntitiesByReview,
   changeStatus,
   findAllReviewsByProcess,
};
