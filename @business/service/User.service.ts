import { TUserRequest } from "@business/dto/request/user.request";
import {
  TUserPaginationResponse,
  TUserResponse,
} from "@business/dto/response/user.response";
import { clientRequest } from "@business/service/base/httpHandler.service";
import { TPageParams, TPaginatedResult } from "@business/dto/common.types";
import { TUserUpdateLanguageRequest } from "@business/dto/request/updateLanguage.request";

async function register(data: TUserRequest): Promise<boolean> {
  return clientRequest<boolean>({
    url: "User/register_user",
    method: "post",
    sucessAlert: false,
    body: data,
  });
}
async function update(data: TUserRequest): Promise<boolean> {
  return clientRequest<boolean>({
    url: "User/update_user",
    method: "put",
    sucessAlert: false,
    body: data,
  });
}
async function activateDeactivate(analystId: string): Promise<boolean> {
  return clientRequest<boolean>({
    url: `User/activate_deactivate_user?analystId=${analystId}`,
    method: "patch",
    sucessAlert: false,
  });
}
async function changePassword(data: any): Promise<boolean> {
  return clientRequest<boolean>({
    url: "User/change_password",
    method: "patch",
    sucessAlert: true,
    body: data,
  });
}
async function remove(analystId: string): Promise<boolean> {
  return clientRequest<boolean>({
    url: `User/delete_user?analystId=${analystId}`,
    method: "delete",
    sucessAlert: false,
  });
}
async function findById(userId: string): Promise<TUserResponse | null> {
  return clientRequest<TUserResponse | null>({
    url: `User/find_user_by_id?userId=${userId}`,
    method: "get",
    sucessAlert: false,
  });
}
async function findByToken(): Promise<TUserResponse | null> {
  return clientRequest<TUserResponse | null>({
    url: "User/find_user_by_token",
    method: "get",
    sucessAlert: false,
  });
}
async function findAllWithPagination(
  pageParams: TPageParams
): Promise<TUserPaginationResponse> {
  const queryParams = new URLSearchParams({
    PageSize: pageParams.pageSize.toString(),
    PageNumber: pageParams.pageNumber.toString(),
  });
  return clientRequest<TUserPaginationResponse>({
    url: `User/get_all_users_with_pagination?${queryParams}`,
    method: "get",
    sucessAlert: false,
  });
}
async function checkUserEmail(email: string): Promise<boolean> {
  return clientRequest<boolean>({
    url: `User/check_user_email?email=${email}`,
    method: "get",
    sucessAlert: false,
  });
}

async function resetPasswordSendEmail(email: any): Promise<boolean> {
  return clientRequest<boolean>({
    url: "User/recover_password",
    method: "PATCH",
    body: email,
    instanceType: "public",
    sucessAlert: true,
  });
}

async function updateMyLanguage(
  data: TUserUpdateLanguageRequest
): Promise<boolean> {
  return clientRequest<boolean>({
    url: `Users/me/language`,
    method: "put",
    sucessAlert: false,
    body: data,
  });
}


export const userService = {
  register,
  update,
  activateDeactivate,
  changePassword,
  remove,
  findById,
  findByToken,
  findAllWithPagination,
  checkUserEmail,
  resetPasswordSendEmail,
  updateMyLanguage,
};
