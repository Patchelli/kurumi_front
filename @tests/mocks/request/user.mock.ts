import { Route } from "playwright/test";
import { userMock } from "../dto/user.mock";

const getUserWithPaginationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userPaginationResponseMock),
  });
};

const activateOrInactivateUserMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userActivateOrInactivateRequestMock),
  });
};

const getUserWithPaginationFilterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userFilterPaginationResponseMock),
  });
};

const getUserWithPaginationMockTwo = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userPaginationResponsePageTwoMock),
  });
};

const getUserWithPaginationMockAfterRegistration = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userPaginationResponseAfterRegisterMock),
  });
};

const postUserRegisterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userRegisterRequestMock),
  });
};

const getUserWithPaginationMockAfterUpdate = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userPaginationResponseAfterUpdateMock),
  });
};

const getByIdUserMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(userMock.userGetByIdResponseMock),
  });
};

export const userRequestMock = {
  getUserWithPaginationMock,
  activateOrInactivateUserMock,
  getUserWithPaginationFilterMock,
  getUserWithPaginationMockTwo,
  postUserRegisterMock,
  getUserWithPaginationMockAfterRegistration,
  getUserWithPaginationMockAfterUpdate,
  getByIdUserMock,
};
