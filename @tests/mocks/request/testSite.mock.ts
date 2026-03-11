import { Route } from "playwright/test";
import { testSiteMock } from "../dto/testSite.mock";

const getTestSiteWithPaginationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testSiteMock.testSitePaginationResponseMock),
  });
};

const activateOrInactivateTestSiteMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testSiteMock.testSiteActivateOrInactivateRequestMock),
  });
};

const getTestSiteWithPaginationFilterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testSiteMock.testSiteFilterPaginationResponseMock),
  });
};

const getTestSiteWithPaginationMockTwo = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testSiteMock.testSitePaginationResponsePageTwoMock),
  });
};

const postTestSiteRegisterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testSiteMock.testSiteRegisterRequestMock),
  });
};
const getTestSiteWithPaginationMockAfterRegistration = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      testSiteMock.testSitePaginationResponseAfterRegisterMock
    ),
  });
};

const getTestSiteWithPaginationMockAfterUpdate = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      testSiteMock.testSitePaginationResponseAfterUpdateMock
    ),
  });
};

const testSiteGetByIdMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testSiteMock.testSiteGetByIdResponseMock),
  });
};

export const testSiteRequestMock = {
  getTestSiteWithPaginationMock,
  activateOrInactivateTestSiteMock,
  getTestSiteWithPaginationFilterMock,
  getTestSiteWithPaginationMockTwo,
  postTestSiteRegisterMock,
  getTestSiteWithPaginationMockAfterRegistration,
  testSiteGetByIdMock,
  getTestSiteWithPaginationMockAfterUpdate,
};
