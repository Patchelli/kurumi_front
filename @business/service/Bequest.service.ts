import { TBequestRequest } from "@business/dto/request/bequest.request";
import { TBequestResponse } from "@business/dto/response/bequest.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function save(data: TBequestRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Bequest/save_bequest",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TBequestRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Bequest/update_bequest",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Bequest/delete_bequest?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TBequestResponse | null> {
   return clientRequest<TBequestResponse | null>({
      url: `Bequest/find_bequest?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<TBequestResponse[]> {
   return clientRequest<TBequestResponse[]>({
      url: "Bequest/find_all_bequest",
      method: "get",
      sucessAlert: false,
   });
}

export const bequestService = {
   save,
   update,
   remove,
   findBy,
   findAll,
};
