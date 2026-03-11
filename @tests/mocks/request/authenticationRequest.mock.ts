import { Route } from "@playwright/test";
import { authenticationMock } from "../dto/authetication.mock";

export const mockInvalidLogin = async (route: Route) => {
  await route.fulfill({
    status: 400,
    contentType: "application/json",
    body: JSON.stringify([
      {
        key: "Geração ou atualização de token",
        value: "Login ou senha inválido",
      },
    ]),
  });
};
export const mockValidLogin = async (route: Route) => {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(authenticationMock.generateAcessTokenResponse),
  });
};
