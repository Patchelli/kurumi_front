import { Route } from "playwright/test";
import { notificationMock } from "../dto/generalNotification.mock";

const getNotificationWithPaginationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(notificationMock.notificationPaginationResponseMock),
  });
};

const deleteNotificationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(false),
  });
};

const getNotificationWithPaginationFilterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      notificationMock.notificationFilterPaginationResponseMock
    ),
  });
};

const getNotificationWithPaginationMockTwo = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      notificationMock.notificationPaginationResponsePageTwoMock
    ),
  });
};
const getAllTestSitesMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(notificationMock.allTestSitesMock),
  });
};
const getFilter = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(notificationMock.filterMock),
  });
};

const getNotificationWithPaginationMockAfterRegistration = async (
  route: Route
) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      notificationMock.notificationPaginationResponseAfterRegisterMock
    ),
  });
};

const postNotificationRegisterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(notificationMock.notificationRegisterRequestMock),
  });
};
const postNotificationUpdateMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(true),
  });
};

const getNotificationWithPaginationMockAfterUpdate = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      notificationMock.notificationPaginationResponseAfterUpdateMock
    ),
  });
};

const getByIdNotificationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(notificationMock.notificationGetByIdResponseMock),
  });
};

export const notificationRequestMock = {
  getNotificationWithPaginationMock,
  deleteNotificationMock,
  getNotificationWithPaginationFilterMock,
  getNotificationWithPaginationMockTwo,
  getAllTestSitesMock,
  getFilter,
  postNotificationRegisterMock,
  postNotificationUpdateMock,
  getNotificationWithPaginationMockAfterRegistration,
  getNotificationWithPaginationMockAfterUpdate,
  getByIdNotificationMock,
};
