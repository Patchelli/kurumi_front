import {
   THeirResponse,
   THeirSelectResponse,
   THeirStatusResponse,
} from "@business/dto/response/heir.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function getAllByReview(
   idReview: number
): Promise<THeirSelectResponse[]> {
   return clientRequest<THeirSelectResponse[]>({
      url: `Heir/get_all_heirs_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function getAllForDonationByReview(
   idReview: number
): Promise<THeirResponse[]> {
   return clientRequest<THeirResponse[]>({
      url: `Heir/get_all_heirs_for_donation_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function getStatusByReview(
   idReview: number
): Promise<THeirStatusResponse> {
   return clientRequest<THeirStatusResponse>({
      url: `Heir/get_heir_status_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const heirService = {
   getAllByReview,
   getAllForDonationByReview,
   getStatusByReview,
};
