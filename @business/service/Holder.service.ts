import { THolderRequest } from "@business/dto/request/holder.request";
import { THolderResponse } from "@business/dto/response/holder.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function save(data: THolderRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Holder/save_holder",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: THolderRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Holder/update_holder",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Holder/delete_holder?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<THolderResponse> {
   return clientRequest<THolderResponse>({
      url: `Holder/find_holder?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findByProcess(id: number): Promise<THolderResponse> {
   return clientRequest<THolderResponse>({
      url: `Holder/find_process_holder?idProcess=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function hasTestament(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Holder/has_testament?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function changeHolderTestament(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Holder/change_holder_testament?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}

export const holderService = {
   save,
   update,
   remove,
   findBy,
   findByProcess,
   hasTestament,
   changeHolderTestament,
};
