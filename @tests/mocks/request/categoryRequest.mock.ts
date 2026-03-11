import { Route } from "playwright/test";
import { categoryMock } from "../dto/category.mock";

const getCategoriesWithPaginationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(categoryMock.categoryPaginationResponseMock),
  });
};
const getCategoriesWithPaginationMockTwo = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(categoryMock.categoryPaginationResponsePageTwoMock),
  });
};

const activateOrInactivateCategoryMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(categoryMock.categoryActivateOrInactivateRequestMock),
  });
};

const getCategoriesWithPaginationFilterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(categoryMock.categoryFilterPaginationResponseMock),
  });
};
const getCategoriesWithPaginationMockAfterRegistration = async (
  route: Route
) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      categoryMock.categoryPaginationResponseAfterRegisterMock
    ),
  });
};

const getCategoriesWithPaginationMockAfterUpdate = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      categoryMock.categoryPaginationResponseAfterUpdateMock
    ),
  });
};

const postCategoryRegisterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(categoryMock.categoryRegisterRequestMock),
  });
};

const categoryGetByIdMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(categoryMock.categoryGetByIdResponseMock),
  });
};

export const categoryRequestMock = {
  getCategoriesWithPaginationMock,
  activateOrInactivateCategoryMock,
  getCategoriesWithPaginationFilterMock,
  getCategoriesWithPaginationMockTwo,
  getCategoriesWithPaginationMockAfterRegistration,
  postCategoryRegisterMock,
  categoryGetByIdMock,
  getCategoriesWithPaginationMockAfterUpdate,
};
