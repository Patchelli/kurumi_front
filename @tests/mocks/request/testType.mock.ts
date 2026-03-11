import { Route } from "playwright/test";
import { testTypeMock } from "../dto/testType.mock";

const getTestTypeWithPaginationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testTypeMock.testTypePaginationResponseMock),
  });
};

const activateOrInactivateTestTypeMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testTypeMock.testTypeActivateOrInactivateRequestMock),
  });
};

const getTestTypeWithPaginationFilterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testTypeMock.testTypeFilterPaginationResponseMock),
  });
};

const getTestTypeWithPaginationMockTwo = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testTypeMock.testTypePaginationResponsePageTwoMock),
  });
};

const getTestTypeWithPaginationMockAfterRegistration = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      testTypeMock.testTypePaginationResponseAfterRegisterMock
    ),
  });
};

const postTestTypeRegisterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testTypeMock.testTypeRegisterRequestMock),
  });
};

const getTestTypeWithPaginationMockAfterUpdate = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      testTypeMock.testTypePaginationResponseAfterUpdateMock
    ),
  });
};

const testTypeGetByIdMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(testTypeMock.testTypeGetByIdResponseMock),
  });
};

export const testTypeRequestMock = {
  getTestTypeWithPaginationMock,
  activateOrInactivateTestTypeMock,
  getTestTypeWithPaginationFilterMock,
  getTestTypeWithPaginationMockTwo,
  postTestTypeRegisterMock,
  getTestTypeWithPaginationMockAfterRegistration,
  testTypeGetByIdMock,
  getTestTypeWithPaginationMockAfterUpdate,
};
