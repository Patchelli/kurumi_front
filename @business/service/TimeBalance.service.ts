import type { TTimeBalanceResponse } from "@business/dto/response/timeBalance.response";
import { clientRequest } from "./base/httpHandler.service";

const get = () => clientRequest<TTimeBalanceResponse>({ url: `TimeBalance?at=${Date.now()}`, method: "get" });
const start = () => clientRequest<TTimeBalanceResponse>({ url: "TimeBalance/start", method: "post" });
const pause = () => clientRequest<TTimeBalanceResponse>({ url: "TimeBalance/pause", method: "post" });

export const TIME_BALANCE_CHANGED_EVENT = "time-balance:changed";
export const notifyTimeBalanceChanged = () => window.dispatchEvent(new Event(TIME_BALANCE_CHANGED_EVENT));

export const timeBalanceService = { get, start, pause };
