import { test, expect } from "playwright/test";
import { mockValidLogin } from "../mocks/request/authenticationRequest.mock";
import { userRequestMock } from "../mocks/request/user.mock";

test.beforeEach(async ({ page }) => {
  await page.route("**/Authentication/generate_access_token*", mockValidLogin);
  await page.route(
    "**/User/get_users_with_pagination?PageNumber=1&PageSize=10*",
    userRequestMock.getUserWithPaginationMock
  );

  await page.goto("/user");
});

test.describe("User Page", () => {
  //////TESTE TABELA//////
  test("user page is visible", async ({ page }) => {
    const title = page.locator("#title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Administradores`);
  });

  test("user table is visible", async ({ page }) => {
    const table = page.locator("#table-web");
    await expect(table).toBeVisible();
    const tableBody = page.locator("#table-web > div:nth-child(2)");
    await expect(tableBody).toBeVisible();
  });

  test("user table has items", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowName = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowName?.trim()).toBe("Teste 1");

    const firstRowLogin = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowLogin?.trim()).toBe("teste@xbits.com");

    const firstRowEmail = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowEmail?.trim()).toBe("teste@xbits.com");

    const firstRowOrganizer = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowOrganizer?.trim()).toBe("123");

    const firstRowPermission = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowPermission?.trim()).toBe("Administrador");

    const statusSwitch = firstRow.locator("div:nth-child(6) span.is-checked");
    await expect(statusSwitch).toBeVisible();

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();
  });

  test("clicking on switch button opens inactivation modal", async ({
    page,
  }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    await page.route(
      "**/User/activate_or_deactivate_user?userId=f93a80f5-77f6-4ccc-69c1-08dd9de442cc*",
      userRequestMock.activateOrInactivateUserMock
    );

    // 2) Clica no switch da primeira linha
    const statusSwitch = rows
      .first()
      .locator("div:nth-child(6) span.is-checked");
    await statusSwitch.click();

    // 3) Seleciona somente o modal visível
    const modal = page.locator("#modal-inativation:visible").first();
    await expect(modal).toBeVisible();

    // 4) Verifica conteúdo do modal
    await expect(modal.locator("h1")).toHaveText("Confirmar Inativação");
    await expect(modal.locator("#falseAction")).toHaveText("Fechar");
    await expect(modal.locator("#trueActionModal")).toHaveText("Confirmar");

    await modal.locator("#trueActionModal").click({ force: true });
    await expect(modal).not.toBeVisible();

    // 8) Verifica se exibiu mensagem de sucesso
    await expect(
      page.locator("text=A ação foi realizada com sucesso.")
    ).toBeVisible();
  });

  test("populating filter and doing search", async ({ page }) => {
    await page.route(
      "**/User/get_users_with_pagination?PageNumber=1&PageSize=10&DisplayName=Teste+1&Login=teste%40xbits.com&Email=teste%40xbits.com&Identifier=123&Role=b0eebf72-eb13-4ae9-9389-03e441e81357&Status=true*",
      userRequestMock.getUserWithPaginationFilterMock
    );

    const inputName = page.locator("#input-name-base");
    const inputLogin = page.locator("#input-login-base");
    const inputEmail = page.locator("#input-email-base");
    const inputIdentifier = page.locator("#input-identifier-base");
    const inputRoles = page.locator("#select-perfil-base");
    const inputStatus = page.locator("#select-status-base");

    await expect(inputName).toBeVisible();
    await expect(inputLogin).toBeVisible();
    await expect(inputEmail).toBeVisible();
    await expect(inputIdentifier).toBeVisible();
    await expect(inputRoles).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await inputName.fill("Teste 1");
    await inputLogin.fill("teste@xbits.com");
    await inputEmail.fill("teste@xbits.com");
    await inputIdentifier.fill("123");

    await inputRoles.click();
    await page
      .locator("#select-perfil-list")
      .getByText("Administrador", { exact: true })
      .click();

    await inputStatus.click();
    await page
      .locator("#select-status-list")
      .getByText("Ativo", { exact: true })
      .click();

    const searchButton = page.locator("#btn-filter");
    await expect(searchButton).toBeVisible();
    await searchButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowName = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowName?.trim()).toBe("Teste 1");
    const firstRowLogin = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowLogin?.trim()).toBe("teste@xbits.com");
    const firstRowEmail = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowEmail?.trim()).toBe("teste@xbits.com");

    const firstRowIdentifier = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowIdentifier?.trim()).toBe("123");

    const firstRowProfile = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowProfile?.trim()).toBe("Administrador");

    const statusSwitch = firstRow.locator("div:nth-child(6) span.is-checked");
    await expect(statusSwitch).toBeVisible();
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    const clearButton = page.locator("#btn-clear");
    await expect(clearButton).toBeVisible();
    await clearButton.click();
    // Verificações após limpar (corrigidas)
    await expect(inputName).toHaveValue("");
    await expect(inputLogin).toHaveValue("");
    await expect(inputEmail).toHaveValue("");
    await expect(inputIdentifier).toHaveValue("");
    await expect(page.locator("#select-status-base")).toHaveText("Selecione");
    await expect(page.locator("#select-perfil-base")).toHaveText("Selecione");
    await expect(rows).toHaveCount(10);
  });

  test("clicking on new user button navigates to new user page", async ({
    page,
  }) => {
    const buttonNew = page.locator("#btn-new");
    await expect(buttonNew).toBeVisible();

    await Promise.all([page.waitForURL("/user/register"), buttonNew.click()]);

    await expect(page).toHaveURL("http://localhost:3000/user/register");
    const titleCategory = page.locator("h2");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Cadastrar administrador`);
  });

  test("clicking on edit button navigates to edit page", async ({ page }) => {
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/user/register?id=f93a80f5-77f6-4ccc-69c1-08dd9de442cc"),
      editButton.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/user/register?id=f93a80f5-77f6-4ccc-69c1-08dd9de442cc"
    );
  });

  //TESTE DE PAGINAÇÃO
  test("pagination is visible", async ({ page }) => {
    await expect(page.locator("div#pagination-user")).toBeVisible();
  });

  test("clicking on next page button changes page", async ({ page }) => {
    await page.route(
      "**/User/get_users_with_pagination?PageNumber=2&PageSize=10*",
      userRequestMock.getUserWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-user #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste 11");
  });

  test("clicking on previous page button changes page", async ({ page }) => {
    await page.route(
      "**/User/get_users_with_pagination?PageNumber=2&PageSize=10*",
      userRequestMock.getUserWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-user #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rowsPage2 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage2).toHaveCount(1);
    const firstRowPage2 = rowsPage2.first();
    const textPage2 = await firstRowPage2.locator("div").nth(0).textContent();
    expect(textPage2?.trim()).toBe("Teste 11");

    await page.route(
      "**/User/get_users_with_pagination?PageNumber=1&PageSize=10*",
      userRequestMock.getUserWithPaginationMock
    );

    const prevButton = page.locator("#pagination-user #pagination-btn-prev");
    await expect(prevButton).toBeEnabled();
    await prevButton.click();

    const rowsPage1 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage1).toHaveCount(10);
    const firstRowPage1 = rowsPage1.first();
    const textPage1 = await firstRowPage1.locator("div").nth(0).textContent();
    expect(textPage1?.trim()).toBe("Teste 1");
  });

  //TESTE DE CRIAÇÃO
  test("creation user", async ({ page }) => {
    const newButton = page.locator("#btn-new");
    await expect(newButton).toBeVisible();
    await Promise.all([page.waitForURL("/user/register"), newButton.click()]);

    const title = page.locator("h2");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Cadastrar administrador`);

    const inputName = page.locator("#name-base");
    const inputLogin = page.locator("#login-base");
    const inputEmail = page.locator("#email-base");
    const inputIdentifier = page.locator("#identifier-base");
    const inputPerfil = page.locator("#roles-base");
    const inputStatus = page.locator("#status-base");

    await expect(inputName).toBeVisible();
    await expect(inputLogin).toBeVisible();
    await expect(inputEmail).toBeVisible();
    await expect(inputIdentifier).toBeVisible();
    await expect(inputPerfil).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await inputName.fill("Teste criado");
    await inputLogin.fill("testecriado@xbits.com");
    await inputEmail.fill("testecriado@xbits.com");
    await inputIdentifier.fill("123456");
    await inputPerfil.click();
    await page
      .locator("#roles-list")
      .getByText("Administrador", { exact: true })
      .click();
    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();

    const saveButton = page.locator("#btn-save");
    await expect(saveButton).toBeVisible();

    await page.route(
      "**/User/register_user*",
      userRequestMock.postUserRegisterMock
    );
    await saveButton.click();
    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    page.route(
      "**/User/get_users_with_pagination?PageNumber=1&PageSize=10*",
      userRequestMock.getUserWithPaginationMockAfterRegistration
    );
    await expect(page).toHaveURL("http://localhost:3000/user");
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowName = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowName?.trim()).toBe("Teste criado");
    const firstRowLogin = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowLogin?.trim()).toBe("testecriado@xbits.com");
    const firstRowEmail = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowEmail?.trim()).toBe("testecriado@xbits.com");
    const firstRowIdentifier = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowIdentifier?.trim()).toBe("123456");
    const firstRowProfile = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowProfile?.trim()).toBe("Administrador");
  });

  //TESTE DE EDiÇAO
  test("edit user", async ({ page }) => {
    await page.route(
      "**/User/get_users_with_pagination**",
      userRequestMock.getUserWithPaginationMockAfterRegistration
    );
    await page.route(
      "**/User/get_users_by_id?**",
      userRequestMock.getByIdUserMock
    );

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL(
        "**/user/register?id=e37a590b-f7c2-42c5-bb38-d7069b9addb9"
      ),
      editButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toHaveText("Cadastrar administrador");

    const inputName = page.locator("#name-base");
    const inputLogin = page.locator("#login-base");
    const inputEmail = page.locator("#email-base");
    const inputIdentifier = page.locator("#identifier-base");
    const inputPerfil = page.locator("#roles-base");
    const inputStatus = page.locator("#status-base");

    await expect(inputName).toBeVisible();
    await expect(inputLogin).toBeVisible();
    await expect(inputEmail).toBeVisible();
    await expect(inputIdentifier).toBeVisible();
    await expect(inputPerfil).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await expect(inputName).toHaveValue("Teste criado");
    await expect(inputLogin).toHaveValue("testecriado@xbits.com");
    await expect(inputEmail).toHaveValue("testecriado@xbits.com");
    await expect(inputIdentifier).toHaveValue("123456");

    await expect(inputPerfil).toHaveText("Administrador");
    await expect(inputStatus).toHaveText("Ativo");

    await inputPerfil.click();
    await page
      .locator("#roles-list")
      .getByText("Administrador", { exact: true })
      .click();
    await inputPerfil.click();

    await inputName.fill("Teste editado");
    await inputLogin.fill("testeeditado1@xbits.com");
    await inputEmail.fill("testeeditado1@xbits.com");
    await inputIdentifier.fill("654321");

    await inputPerfil.click();
    await page
      .locator("#roles-list")
      .getByText("Tester", { exact: true })
      .click();

    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();

    const saveButton = page.locator("#btn-save");

    await page.route(
      "**/User/update_user*",
      userRequestMock.postUserRegisterMock
    );
    await page.route(
      "**/User/get_users_with_pagination**",
      userRequestMock.getUserWithPaginationMockAfterUpdate
    );

    await saveButton.click();

    await expect(page).toHaveURL("http://localhost:3000/user");

    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();
  });
});
