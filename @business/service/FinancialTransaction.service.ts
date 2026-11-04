import { clientRequest } from "./base/httpHandler.service";
import { TFinancialTransactionRequest, TFinancialDistributionRequest, TMoneyBoxMoveRequest } from "../dto/request/financialTransaction.request";
import { TFinancialTransactionResponse, TFinancialSummaryResponse, TMoneyBoxSourceBalance } from "../dto/response/financialTransaction.response";

const route = "FinancialTransaction";
async function findAll() {
  return (await clientRequest<TFinancialTransactionResponse[]>({ url: `${route}/find_all`, method: "get" })) ?? [];
}
async function summary() {
  return clientRequest<TFinancialSummaryResponse>({ url: `${route}/summary`, method: "get" });
}
async function register(body: TFinancialTransactionRequest) {
  return clientRequest<number>({ url: `${route}/register`, method: "post", body });
}
async function update(id: number, body: TFinancialTransactionRequest) {
  return clientRequest<number>({ url: `${route}/update`, method: "put", body: { ...body, id } });
}
async function remove(id: number) {
  return clientRequest<number>({ url: `${route}/delete?id=${id}`, method: "delete" });
}
async function distribute(body: TFinancialDistributionRequest) {
  return clientRequest<boolean>({ url: `${route}/distribute`, method: "post", body });
}
async function moveMoneyBox(body: TMoneyBoxMoveRequest) {
  return clientRequest<boolean>({ url: `${route}/move_money_box`, method: "post", body });
}
async function moneyBoxSources() {
  return (await clientRequest<TMoneyBoxSourceBalance[]>({ url: `${route}/money_box_sources`, method: "get" })) ?? [];
}
export const financialTransactionService = { findAll, summary, register, update, remove, distribute, moveMoneyBox, moneyBoxSources };
