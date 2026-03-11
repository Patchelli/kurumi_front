import { TStepRequest } from "@business/dto/request/step.request";
import { TReviewResponse } from "@business/dto/response/review.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function addStep(data: TStepRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Review/add_step",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function cloneReview(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Review/clone_review?id=${id}`,
      method: "patch",
      sucessAlert: true,
      textAlert: "Revisão duplicada com sucesso!",
   });
}
async function finalizeReview(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Review/finalize_review?id=${id}`,
      method: "put",
      sucessAlert: false,
   });
}
async function remove(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Review/delete_review?idReview=${idReview}`,
      method: "delete",
      sucessAlert: true,
      textAlert: "Revisão deletada com sucesso!",
   });
}
async function findReview(id: number): Promise<TReviewResponse> {
   return clientRequest<TReviewResponse>({
      url: `Review/find_review?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}

export const reviewService = {
   addStep,
   cloneReview,
   finalizeReview,
   remove,
   findReview,
};
