import { TExpensesRequest } from "@business/dto/request/expenses.request";
import { TExpensesResponse } from "@business/dto/response/expenses.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";

async function save(data: TExpensesRequest): Promise<boolean> {
  return clientRequest<boolean>({
    url: "Expenses/save_expenses",
    method: "post",
    sucessAlert: false,
    body: data,
  });
}
async function update(data: TExpensesRequest): Promise<boolean> {
  return clientRequest<boolean>({
    url: "Expenses/update_expenses",
    method: "put",
    sucessAlert: false,
    body: data,
  });
}
async function remove(id: number): Promise<boolean> {
  return clientRequest<boolean>({
    url: `Expenses/delete_expenses?id=${id}`,
    method: "delete",
    sucessAlert: false,
  });
}
async function findBy(id: number): Promise<TExpensesResponse | null> {
  return clientRequest<TExpensesResponse | null>({
    url: `Expenses/find_expenses?id=${id}`,
    method: "get",
    sucessAlert: false,
  });
}
async function findAll(idReview: number): Promise<TExpensesResponse[]> {
  return clientRequest<TExpensesResponse[]>({
    url: "Expenses/find_all_expenses?idReview=" + idReview,
    method: "get",
    sucessAlert: false,
  });
}
async function findAllPaginated(
  pageParams: TPageParams
): Promise<TPaginatedResult<TExpensesResponse>> {
  const queryParams = new URLSearchParams({
    PageSize: pageParams.pageSize.toString(),
    PageNumber: pageParams.pageNumber.toString(),
  });
  return clientRequest<TPaginatedResult<TExpensesResponse>>({
    url: `Expenses/find_all_expenses_pagination?${queryParams}`,
    method: "get",
    sucessAlert: false,
  });
}
async function validate(data: TExpensesRequest): Promise<boolean> {
  return clientRequest<boolean>({
    url: "Expenses/validate_expense",
    method: "post",
    sucessAlert: false,
    body: data,
  });
}
async function anyByReview(idReview: number): Promise<boolean> {
  return clientRequest<boolean>({
    url: `Expenses/any_expenses_by_review?idReview=${idReview}`,
    method: "get",
    sucessAlert: false,
  });
}

export const expensesService = {
  save,
  validate,
  update,
  remove,
  findBy,
  findAll,
  findAllPaginated,
  anyByReview,
};
