import { TRequesterRequest } from "@dtos/request/requester.request";
import { TRequesterResponse } from "@dtos/response/requester.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function save(data: TRequesterRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Requester/save_requester",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TRequesterRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Requester/update_requester",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Requester/delete_requester?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TRequesterResponse> {
   return clientRequest<TRequesterResponse>({
      url: `Requester/find_requester?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function getProcessRequester(
   idProcess: number
): Promise<TRequesterResponse> {
   return clientRequest<TRequesterResponse>({
      url: `Requester/find_process_requester?idProcess=${idProcess}`,
      method: "get",
      sucessAlert: false,
   });
}

export const requesterService = {
   save,
   update,
   remove,
   findBy,
   getProcessRequester,
};
