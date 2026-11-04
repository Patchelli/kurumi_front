import type { TActivityRequest, TActivityRewardType } from "@business/dto/request/activity.request";
import type { TActivityResponse, TPartnerResponse } from "@business/dto/response/activity.response";
import { clientRequest } from "./base/httpHandler.service";

const route = "Activity";

const findAll = async () =>
  (await clientRequest<TActivityResponse[]>({ url: `${route}/find_all`, method: "get" })) ?? [];

const register = (body: TActivityRequest) =>
  clientRequest<number>({ url: `${route}/register`, method: "post", body });

const update = (id: number, body: TActivityRequest) =>
  clientRequest<number>({ url: `${route}/update`, method: "put", body: { ...body, id } });

const remove = (id: number) =>
  clientRequest<number>({ url: `${route}/delete?id=${id}`, method: "delete" });

const complete = (activityId: number, choice: TActivityRewardType, goalId?: number) =>
  clientRequest<boolean>({ url: `${route}/complete`, method: "post", body: { activityId, choice, goalId } });

const start = (activityId: number) =>
  clientRequest<boolean>({ url: `${route}/start`, method: "post", body: { activityId } });

const undoComplete = (activityId: number) =>
  clientRequest<boolean>({ url: `${route}/undo_complete`, method: "post", body: { activityId } });

const approve = (activityId: number) =>
  clientRequest<boolean>({ url: `${route}/approve`, method: "post", body: { activityId } });

const disapprove = (activityId: number) =>
  clientRequest<boolean>({ url: `${route}/disapprove`, method: "post", body: { activityId } });

const findPartners = async () =>
  (await clientRequest<TPartnerResponse[]>({ url: "PartnerInvitation/partners", method: "get" })) ?? [];

export const activityService = { findAll, register, update, remove, start, complete, undoComplete, approve, disapprove, findPartners };
