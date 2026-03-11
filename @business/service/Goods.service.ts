import { TGoodsRequest } from "@business/dto/request/goods.request";
import { TGoodsResponse } from "@business/dto/response/goods.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TGoodsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Goods/save_goods",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}
async function update(data: TGoodsRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Goods/update_goods",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}
async function remove(id: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Goods/delete_goods?id=${id}`,
      method: "delete",
      sucessAlert: false,
   });
}
async function findBy(id: number): Promise<TGoodsResponse | null> {
   return clientRequest<TGoodsResponse | null>({
      url: `Goods/find_goods?id=${id}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAll(): Promise<TGoodsResponse[]> {
   return clientRequest<TGoodsResponse[]>({
      url: "Goods/find_all_goods",
      method: "get",
      sucessAlert: false,
   });
}
async function findAllPaginated(
   pageParams: TPageParams
): Promise<TPaginatedResult<TGoodsResponse>> {
   const queryParams = new URLSearchParams({
      PageSize: pageParams.pageSize.toString(),
      PageNumber: pageParams.pageNumber.toString(),
   });
   return clientRequest<TPaginatedResult<TGoodsResponse>>({
      url: `Goods/find_all_goods_pagination?${queryParams}`,
      method: "get",
      sucessAlert: false,
   });
}
async function findAllByReview(idReview: number): Promise<TGoodsResponse[]> {
   return clientRequest<TGoodsResponse[]>({
      url: `Goods/find_all_goods_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}
async function anyByReview(idReview: number): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Goods/any_goods_by_review?idReview=${idReview}`,
      method: "get",
      sucessAlert: false,
   });
}

export const goodsService = {
   save,
   update,
   remove,
   findBy,
   findAll,
   findAllPaginated,
   findAllByReview,
   anyByReview,
};
