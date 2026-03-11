import { test, expect } from "playwright/test";

test.describe("Home Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("home page is visible", async ({ page }) => {
    const titleHome = page.locator("#title");
    await expect(titleHome).toBeVisible();
    await expect(titleHome).toHaveText(`Bem-vindo(a)`);
  });
});
