import type { TMentoredRegisterRequest, TMentoredUpdateRequest } from "@business/dto/request/mentored.request";
import type { TMentoredPage, TMentoredResponse } from "@business/dto/response/mentored.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

const route = "User";

const findAll = () => clientRequest<TMentoredPage>({
  url: `${route}/get_all_users_mentored_with_pagination?PageSize=10&PageNumber=1`,
  method: "get",
});

const register = (body: TMentoredRegisterRequest) => clientRequest<boolean>({
  url: `${route}/register_mentored`,
  method: "post",
  body,
});

const activateDeactivate = (mentoredId: string) => clientRequest<boolean>({
  url: `${route}/activate_deactivate_mentored?mentoredId=${mentoredId}`,
  method: "patch",
});

const update = (body: TMentoredUpdateRequest) => clientRequest<boolean>({
  url: `${route}/update_mentored`,
  method: "put",
  body,
});

const findById = (userId: string) => clientRequest<TMentoredResponse | null>({
  url: `${route}/find_user_by_id_mentored?userId=${userId}`,
  method: "get",
});

export const mentoredService = { findAll, findById, register, update, activateDeactivate };
