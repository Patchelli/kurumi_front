import { TStepRequest } from "@business/dto/request/step.request";
import { TStepResponse } from "@business/dto/response/step.response";
import { EStep } from "@business/enum/EStep";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function save(data: TStepRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Step/save_step",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function findBy(id: number): Promise<TStepResponse | null> {
   return clientRequest<TStepResponse | null>({
      url: `Step/find_step?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllByReview(idReview: number): Promise<TStepResponse[]> {
   return clientRequest<TStepResponse[]>({
      url: `Step/find_steps_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllByStage(
   step: EStep,
   reviewId: number
): Promise<TStepResponse[]> {
   return clientRequest<TStepResponse[]>({
      url: `Step/find_steps_by_stage?step=${step}&reviewId=${reviewId}`,
      method: "get",
      sucessAlert: false,
   });
}

export const stepService = {
   save,
   findBy,
   findAllByReview,
   findAllByStage,
};
