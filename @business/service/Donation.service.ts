import {
   TDonationPaginationRequest,
   TDonationRequest,
} from "@business/dto/request/donation.request";
import { TDonationResponse } from "@business/dto/response/donation.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TDonationRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Donation/save_donation",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TDonationRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Donation/update_donation",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Donation/delete_donation?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TDonationResponse | null> {
   return clientRequest<TDonationResponse | null>({
      url: `Donation/find_donation?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(idReview: number): Promise<TDonationResponse[]> {
   return clientRequest<TDonationResponse[]>({
      url: "Donation/find_all_donations?idReview=" + idReview,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TDonationPaginationRequest
): Promise<TPaginatedResult<TDonationResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
      idReview: pageParams.idReview.toString(),
   });
   return clientRequest<TPaginatedResult<TDonationResponse>>({
      url: `Donation/find_all_donations_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Donation/any_donation_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const donationService = {
   save,
   update,
   remove,
   findBy,
   findAll,
   findAllPaginated,
   anyByReview,
};
