import { Route } from "playwright/test";
import { testTypeMock } from "../dto/testType.mock";
import { characteristicMock } from "../dto/characteristic.mock";

const getCharacteristicWithPaginationMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.characteristicPaginationResponseMock
    ),
  });
};

const activateOrInactivateCharacteristicMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.characteristicActivateOrInactivateRequestMock
    ),
  });
};

const getCharacteristicWithPaginationFilterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.characteristicFilterPaginationResponseMock
    ),
  });
};

const getCategoryNameForAutoComplete = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.categoryNameAutoCompleteRequestMock
    ),
  });
};

const getCharacteristicWithPaginationMockTwo = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.characteristicPaginationResponsePageTwoMock
    ),
  });
};

const getCharacteristicWithPaginationMockAfterRegistration = async (
  route: Route
) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.characteristicPaginationResponseAfterRegisterMock
    ),
  });
};

const postCharacteristicRegisterMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(characteristicMock.characteristicRegisterRequestMock),
  });
};

const getCharacteristicWithPaginationMockAfterUpdate = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(
      characteristicMock.characteristicPaginationResponseAfterUpdateMock
    ),
  });
};

const getCharacteristicByIdMock = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(characteristicMock.characteristicGetByIdResponseMock),
  });
};

export const characteristicRequestMock = {
  getCharacteristicWithPaginationMock,
  activateOrInactivateCharacteristicMock,
  getCharacteristicWithPaginationFilterMock,
  getCategoryNameForAutoComplete,
  getCharacteristicWithPaginationMockTwo,
  postCharacteristicRegisterMock,
  getCharacteristicWithPaginationMockAfterRegistration,
  getCharacteristicByIdMock,
  getCharacteristicWithPaginationMockAfterUpdate,
};
