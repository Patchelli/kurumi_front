import { test, expect } from "@playwright/test";
import { authenticationMock } from "../mocks/dto/authetication.mock";
import {
  mockInvalidLogin,
  mockValidLogin,
} from "../mocks/request/authenticationRequest.mock";

test.describe("Login Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("login form is visible", async ({ page }) => {
    const loginForm = page.locator("form#login");
    await expect(loginForm).toBeVisible();
  });

  test("login with valid credentials", async ({ page }) => {
    await page.route(
      "**/Authentication/generate_access_token*",
      mockValidLogin
    );

    const emailInput = page.locator("#login-base");
    const passwordInput = page.locator("#password-base");
    const submitButton = page.locator("#submit");

    await emailInput.fill("igor@xbits.com.br");
    await passwordInput.fill("@Tester2024");
    await submitButton.click();
    await expect(page).toHaveURL("/");
    const cookies = await page.context().cookies();
    const sessionCookie = cookies.find((cookie) => cookie.name === "session");

    expect(sessionCookie).toBeDefined();
    expect(sessionCookie?.value).not.toBeNull();

    const titleHome = page.locator("h2");
    await expect(titleHome).toBeVisible();
    await expect(titleHome).toHaveText(`Bem-vindo(a)`);
  });

  test("login with invalid credentials", async ({ page }) => {
    await page.route(
      "**/Authentication/generate_access_token*",
      mockInvalidLogin
    );
    const emailInput = page.locator("#login-base");
    const passwordInput = page.locator("#password-base");
    const submitButton = page.locator("#submit");

    await emailInput.fill("igor@xbits.com.br");
    await passwordInput.fill("@Tester");
    await submitButton.click();
    const errorMessage = page.locator("text=Falha na requisição");

    await expect(errorMessage).toBeVisible();
    await expect(page).toHaveURL("/login");
  });

  test("login with empty credentials", async ({ page }) => {
    const emailInput = page.locator("#login-base");
    const passwordInput = page.locator("#password-base");
    const submitButton = page.locator("#submit");

    await emailInput.fill("");
    await passwordInput.fill("");
    await submitButton.click();
    const errorMessageLogin = page.locator("#login-error");
    await expect(errorMessageLogin).toBeVisible();
    await expect(errorMessageLogin).toHaveText("Campo obrigatório");
    const errorMessagePassword = page.locator("#password-error");
    await expect(errorMessagePassword).toBeVisible();
    await expect(errorMessagePassword).toHaveText("Campo obrigatório");

    await expect(page).toHaveURL("/login");
  });

  test("login with invalid email", async ({ page }) => {
    const emailInput = page.locator("#login-base");
    const passwordInput = page.locator("#password-base");
    const submitButton = page.locator("#submit");

    await emailInput.fill("tester");
    await passwordInput.fill("@Tester2024");
    await submitButton.click();
    const errorMessageLogin = page.locator("#login-error");
    await expect(errorMessageLogin).toBeVisible();
    await expect(errorMessageLogin).toHaveText("Digite um email válido");
    await expect(page).toHaveURL("/login");
  });

  test("login with invalid password", async ({ page }) => {
    await page.route(
      "**/Authentication/generate_access_token*",
      mockInvalidLogin
    );
    const emailInput = page.locator("#login-base");
    const passwordInput = page.locator("#password-base");
    const submitButton = page.locator("#submit");

    await emailInput.fill("igor@xbits.com.br");
    await passwordInput.fill("@Tester");
    await submitButton.click();
    const errorMessage = page.locator("text=Falha na requisição");
    await expect(page).toHaveURL("/login");
  });
});
