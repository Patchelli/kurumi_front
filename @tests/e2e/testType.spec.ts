import { test, expect } from "playwright/test";
import { testTypeRequestMock } from "../mocks/request/testType.mock";
import { mockValidLogin } from "../mocks/request/authenticationRequest.mock";

test.beforeEach(async ({ page }) => {
  await page.route("**/Authentication/generate_access_token*", mockValidLogin);
  await page.route(
    "**/TestType/get_test_types_with_pagination?PageNumber=1&PageSize=10*",
    testTypeRequestMock.getTestTypeWithPaginationMock
  );

  await page.goto("/test/testType");
});

test.describe("TestType Page", () => {
  //////TESTE TABELA DE CATEGORIAS//////
  test("testType page is visible", async ({ page }) => {
    const title = page.locator("#title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Tipos de teste`);
  });

  test("testType table is visible", async ({ page }) => {
    const table = page.locator("#table-web");
    await expect(table).toBeVisible();
    const tableBody = page.locator("#table-web > div:nth-child(2)");
    await expect(tableBody).toBeVisible();
  });

  test("testType table has items", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowDescription = await firstRow
      .locator("div")
      .nth(0)
      .textContent();
    expect(firstRowDescription?.trim()).toBe("Teste1");

    const firstRowRestriction = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowRestriction?.trim()).toBe("Doenças de pele");

    const firstRowIsOnline = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowIsOnline?.trim()).toBe("Sim");

    const statusSwitch = firstRow.locator("div:nth-child(4) span.is-checked");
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
      "**/TestType/activate_or_deactivate_testType?testTypeId=1",
      testTypeRequestMock.activateOrInactivateTestTypeMock
    );

    // 2) Clica no switch da primeira linha
    const statusSwitch = rows
      .first()
      .locator("div:nth-child(4) span.is-checked");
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
      "**/TestType/get_test_types_with_pagination?PageNumber=1&PageSize=10&Description=Teste1&IsOnline=true&Restriction=SkinDiseases&Status=true*",
      testTypeRequestMock.getTestTypeWithPaginationFilterMock
    );

    const inputDescription = page.locator("#input-description-base");
    const inputRestriction = page.locator("#select-restriction");
    const inputIsOnline = page.locator("#select-isOnline");
    const inputStatus = page.locator("#select-status");

    await expect(inputDescription).toBeVisible();
    await expect(inputIsOnline).toBeVisible();
    await expect(inputRestriction).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await inputDescription.fill("Teste1");

    // 1. Clica para abrir o dropdown
    await inputRestriction.click();

    // 2. Espera o dropdown ficar visível (remove a classe hidden)
    await expect(page.locator("#select-restriction-list")).toBeVisible();

    // 3. Localiza a opção específica - observe a estrutura exata
    const option = page.locator(
      '#select-restriction-list div:has-text("Doenças de pele")'
    );
    await expect(option).toBeVisible();

    // 4. Clica na opção - pode precisar de um pequeno delay
    await option.click({ force: true });

    await inputIsOnline.click();
    await page.locator("#select-isOnline-list").getByText("Sim").click();
    await inputStatus.click();
    await page.getByText("Ativo", { exact: true }).click();

    const searchButton = page.locator("#btn-filter");
    await expect(searchButton).toBeVisible();
    await searchButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowTestType = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowTestType?.trim()).toBe("Teste1");
    const firstRowRestriction = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowRestriction?.trim()).toBe("Doenças de pele");
    const firstRowIsOnline = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowIsOnline?.trim()).toBe("Sim");

    const statusSwitch = firstRow.locator("div:nth-child(4) span.is-checked");
    await expect(statusSwitch).toBeVisible();
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    const clearButton = page.locator("#btn-clear");
    await expect(clearButton).toBeVisible();
    await clearButton.click();
    // Verificações após limpar (corrigidas)
    await expect(inputDescription).toHaveValue("");
    await expect(page.locator("#select-restriction-base")).toHaveText(
      "Selecione"
    ); // Verifica no elemento correto
    await expect(page.locator("#select-status-base")).toHaveText("Selecione");
    await expect(page.locator("#select-isOnline-base")).toHaveText("Selecione");
    await expect(rows).toHaveCount(10);
  });

  test("clicking on new testType button navigates to new testType page", async ({
    page,
  }) => {
    const buttonNew = page.locator("#btn-new");
    await expect(buttonNew).toBeVisible();

    await Promise.all([
      page.waitForURL("/test/testType/register"),
      buttonNew.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/test/testType/register"
    );
    const titleCategory = page.locator("h2");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Cadastrar tipo de teste`);
  });

  test("clicking on edit button navigates to edit page", async ({ page }) => {
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/test/testType/register?id=1"),
      editButton.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/test/testType/register?id=1"
    );
  });

  //TESTE DE PAGINAÇÃO
  test("pagination is visible", async ({ page }) => {
    await expect(page.locator("div#pagination-testType")).toBeVisible();
  });

  test("clicking on next page button changes page", async ({ page }) => {
    await page.route(
      "**/TestType/get_test_types_with_pagination?PageNumber=2&PageSize=10*",
      testTypeRequestMock.getTestTypeWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-testType #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste12");
  });

  test("clicking on previous page button changes page", async ({ page }) => {
    await page.route(
      "**/TestType/get_test_types_with_pagination?PageNumber=2&PageSize=10*",
      testTypeRequestMock.getTestTypeWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-testType #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rowsPage2 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage2).toHaveCount(1);
    const firstRowPage2 = rowsPage2.first();
    const textPage2 = await firstRowPage2.locator("div").nth(0).textContent();
    expect(textPage2?.trim()).toBe("Teste12");

    await page.route(
      "**/TestType/get_test_types_with_pagination?PageNumber=1&PageSize=10*",
      testTypeRequestMock.getTestTypeWithPaginationMock
    );

    const prevButton = page.locator(
      "#pagination-testType #pagination-btn-prev"
    );
    await expect(prevButton).toBeEnabled();
    await prevButton.click();

    const rowsPage1 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage1).toHaveCount(10);
    const firstRowPage1 = rowsPage1.first();
    const textPage1 = await firstRowPage1.locator("div").nth(0).textContent();
    expect(textPage1?.trim()).toBe("Teste1");
  });

  //TESTE DE CRIAÇÃO DE TEST TYPE
  test("creation testType", async ({ page }) => {
    const newButton = page.locator("#btn-new");
    await expect(newButton).toBeVisible();
    await Promise.all([
      page.waitForURL("/test/testType/register"),
      newButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Cadastrar tipo de teste`);

    const inputDescription = page.locator("#description-base");
    const inputRestriction = page.locator("#restriction-base");
    const inputStatus = page.locator("#status-base");
    const inputIsOnline = page.locator("#isOnline-base");

    await expect(inputDescription).toBeVisible();
    await expect(inputRestriction).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await expect(inputIsOnline).toBeVisible();
    await expect(inputIsOnline).not.toBeChecked();

    await inputDescription.fill("Teste");
    await inputRestriction.click();
    await page
      .locator("#restriction-list")
      .getByText("Doenças de pele")
      .click();
    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();
    await inputIsOnline.check();
    await expect(inputIsOnline).toBeChecked();

    const saveButton = page.locator("#btn-save");
    await expect(saveButton).toBeVisible();

    await page.route(
      "**/TestType/register_test_type*",
      testTypeRequestMock.postTestTypeRegisterMock
    );
    await saveButton.click();
    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    page.route(
      "**/TestType/get_test_types_with_pagination?PageNumber=1&PageSize=10*",
      testTypeRequestMock.getTestTypeWithPaginationMockAfterRegistration
    );
    await expect(page).toHaveURL("http://localhost:3000/test/testType");
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowTestType = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowTestType?.trim()).toBe("Teste criado");
    const firstRowRestriction = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowRestriction?.trim()).toBe("Doenças de pele");
    const firstRowIsOnline = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowIsOnline?.trim()).toBe("Sim");
  });

  //TESTE DE EDiÇAO DE TEST TYPE
  test("edit testType", async ({ page }) => {
    await page.route(
      "**/TestType/get_test_types_with_pagination?PageNumber=1&PageSize=10*",
      testTypeRequestMock.getTestTypeWithPaginationMockAfterRegistration
    );
    await page.route(
      "**/TestType/get_test_type_by_id?**",
      testTypeRequestMock.testTypeGetByIdMock
    );

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("**/test/testType/register?id=13"),
      editButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toHaveText("Cadastrar tipo de teste");

    const inputDescription = page.locator("#description-base");
    const inputRestriction = page.locator("#restriction-base");
    const inputStatus = page.locator("#status-base");
    const inputIsOnline = page.locator("#isOnline-base");

    await expect(inputDescription).toBeVisible();
    await expect(inputRestriction).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(inputIsOnline).toBeVisible();
    await expect(inputIsOnline).toBeChecked();

    await expect(inputDescription).toHaveValue("Teste criado");
    await expect(inputRestriction).toHaveText("Doenças de pele");
    await expect(inputStatus).toHaveText("Ativo");
    await expect(inputIsOnline).toBeVisible();
    await expect(inputIsOnline).toBeChecked();

    await inputDescription.fill("Teste Editado");

    await inputStatus.click();

    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();

    await inputIsOnline.uncheck();
    await expect(inputIsOnline).not.toBeChecked();
    await expect(inputIsOnline).toBeVisible();

    const saveButton = page.locator("#btn-save");

    await page.route(
      "**/TestType/update_test_type*",
      testTypeRequestMock.postTestTypeRegisterMock
    );
    await page.route(
      "**/TestType/get_test_types_with_pagination?PageNumber=1&PageSize=10*",
      testTypeRequestMock.getTestTypeWithPaginationMockAfterUpdate
    );

    await saveButton.click();

    await expect(page).toHaveURL("http://localhost:3000/test/testType");

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    const firstRow = rows.first();

    const firstRowDescription = await firstRow
      .locator("div")
      .nth(0)
      .textContent();
    expect(firstRowDescription?.trim()).toBe("Teste editado");

    const firstRowRestriction = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowRestriction?.trim()).toBe("Doenças de pele");

    const firstRowIsOnline = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowIsOnline?.trim()).toBe("Não");
  });
});
