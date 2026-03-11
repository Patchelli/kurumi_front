import { test, expect } from "playwright/test";
import { testSiteRequestMock } from "../mocks/request/testSite.mock";
import { mockValidLogin } from "../mocks/request/authenticationRequest.mock";

test.beforeEach(async ({ page }) => {
  await page.route("**/Authentication/generate_access_token*", mockValidLogin);
  await page.route(
    "**/TestSite/get_test_sites_with_pagination?PageNumber=1&PageSize=10*",
    testSiteRequestMock.getTestSiteWithPaginationMock
  );

  await page.goto("/test/testSite");
});

test.describe("TestSite Page", () => {
  //////TESTE TABELA DE CATEGORIAS//////
  test("TestSite page is visible", async ({ page }) => {
    const title = page.locator("#title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Locais de teste`);
  });

  test("TestSite table is visible", async ({ page }) => {
    const table = page.locator("#table-web");
    await expect(table).toBeVisible();
    const tableBody = page.locator("#table-web > div:nth-child(2)");
    await expect(tableBody).toBeVisible();
  });

  test("TestSite table has items", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowDescription = await firstRow
      .locator("div")
      .nth(0)
      .textContent();
    expect(firstRowDescription?.trim()).toBe("Teste 2");

    const firstRowAddress = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowAddress?.trim()).toBe("Rua Teste, 123");

    const firstRowCity = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowCity?.trim()).toBe("Curitiba");

    const firstRowPhoneNumber = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowPhoneNumber?.trim()).toBe("(99) 99999-9999");

    const statusSwitch = firstRow.locator("div:nth-child(5) span.is-checked");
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
      "**/TestSite/activate_or_deactivate_testSite?testSiteId=1",
      testSiteRequestMock.activateOrInactivateTestSiteMock
    );

    // 2) Clica no switch da primeira linha
    const statusSwitch = rows
      .first()
      .locator("div:nth-child(5) span.is-checked");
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
      "**/TestSite/get_test_sites_with_pagination?PageNumber=1&PageSize=10&Description=Teste+2&Address=Rua+Teste&City=Curitiba&Phone=%2899%29+99999-9999&Status=true*",
      testSiteRequestMock.getTestSiteWithPaginationFilterMock
    );

    const inputDescription = page.locator("#input-description-base");
    const inputAddress = page.locator("#input-address-base");
    const inputCity = page.locator("#input-city-base");
    const inputPhone = page.locator("#input-phone-base");
    const inputStatus = page.locator("#select-status");

    await expect(inputDescription).toBeVisible();
    await expect(inputAddress).toBeVisible();
    await expect(inputCity).toBeVisible();
    await expect(inputPhone).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await inputDescription.fill("Teste 2");
    await inputAddress.fill("Rua Teste");
    await inputCity.fill("Curitiba");
    await inputPhone.fill("(99) 99999-9999");
    await inputStatus.click();
    await page.getByText("Ativo", { exact: true }).click();

    const searchButton = page.locator("#btn-filter");
    await expect(searchButton).toBeVisible();
    await searchButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();

    const firstRowTestSite = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowTestSite?.trim()).toBe("Teste 2");

    const firstRowAddress = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowAddress?.trim()).toBe("Rua Teste, 123");

    const firstRowCity = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowCity?.trim()).toBe("Curitiba");

    const firstRowPhoneNumber = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowPhoneNumber?.trim()).toBe("(99) 99999-9999");

    const statusSwitch = firstRow.locator("div:nth-child(5) span.is-checked");
    await expect(statusSwitch).toBeVisible();
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    const clearButton = page.locator("#btn-clear");
    await expect(clearButton).toBeVisible();
    await clearButton.click();

    await expect(inputDescription).toHaveValue("");
    await expect(inputAddress).toHaveValue("");
    await expect(inputCity).toHaveValue("");
    await expect(inputPhone).toHaveValue("");
    await expect(page.locator("#select-status-base")).toHaveText("Selecione");
    await expect(rows).toHaveCount(10);
  });

  test("clicking on new TestSite button navigates to new TestSite page", async ({
    page,
  }) => {
    const buttonNew = page.locator("#btn-new");
    await expect(buttonNew).toBeVisible();

    await Promise.all([
      page.waitForURL("/test/testSite/register"),
      buttonNew.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/test/testSite/register"
    );
    const titleCategory = page.locator("h2");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Cadastrar local de teste`);
  });

  test("clicking on edit button navigates to edit page", async ({ page }) => {
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/test/testSite/register?id=1"),
      editButton.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/test/testSite/register?id=1"
    );
  });

  //TESTE DE PAGINAÇÃO
  test("pagination is visible", async ({ page }) => {
    await expect(page.locator("div#pagination-testSite")).toBeVisible();
  });

  test("clicking on next page button changes page", async ({ page }) => {
    await page.route(
      "**/TestSite/get_test_sites_with_pagination?PageNumber=2&PageSize=10*",
      testSiteRequestMock.getTestSiteWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-testSite #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste 12");
  });

  test("clicking on previous page button changes page", async ({ page }) => {
    await page.route(
      "**/TestSite/get_test_sites_with_pagination?PageNumber=2&PageSize=10*",
      testSiteRequestMock.getTestSiteWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-testSite #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rowsPage2 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage2).toHaveCount(1);
    const firstRowPage2 = rowsPage2.first();
    const textPage2 = await firstRowPage2.locator("div").nth(0).textContent();
    expect(textPage2?.trim()).toBe("Teste 12");

    await page.route(
      "**/TestSite/get_test_sites_with_pagination?PageNumber=1&PageSize=10*",
      testSiteRequestMock.getTestSiteWithPaginationMock
    );

    const prevButton = page.locator(
      "#pagination-testSite #pagination-btn-prev"
    );
    await expect(prevButton).toBeEnabled();
    await prevButton.click();

    const rowsPage1 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage1).toHaveCount(10);
    const firstRowPage1 = rowsPage1.first();
    const textPage1 = await firstRowPage1.locator("div").nth(0).textContent();
    expect(textPage1?.trim()).toBe("Teste 2");
  });

  //TESTE DE CRIAÇÃO DE TEST TYPE
  test("creation testSite", async ({ page }) => {
    const newButton = page.locator("#btn-new");
    await expect(newButton).toBeVisible();
    await Promise.all([
      page.waitForURL("/test/testSite/register"),
      newButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Cadastrar local de teste`);

    const inputDescription = page.locator("#description-base");
    const inputPhone = page.locator("#phone-base");
    const inputZipCode = page.locator("#zipCode-base");
    const inputStreet = page.locator("#street-base");
    const inputNumber = page.locator("#number-base");
    const inputComplement = page.locator("#complement-base");
    const inputDistrict = page.locator("#district-base");
    const inputCity = page.locator("#city-base");
    const inputState = page.locator("#state-base");
    const inputCountry = page.locator("#country-base");
    const inputReference = page.locator("#reference-base");

    const inputStatus = page.locator("#status-base");

    await expect(inputDescription).toBeVisible();
    await expect(inputPhone).toBeVisible();
    await expect(inputZipCode).toBeVisible();
    await expect(inputStreet).toBeVisible();
    await expect(inputNumber).toBeVisible();
    await expect(inputComplement).toBeVisible();
    await expect(inputDistrict).toBeVisible();
    await expect(inputCity).toBeVisible();
    await expect(inputCountry).toBeVisible();
    await expect(inputReference).toBeVisible();
    await expect(inputState).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await inputDescription.fill("Teste criado");
    await inputPhone.fill("(99) 99999-9999");
    await inputZipCode.fill("12345-678");
    await inputStreet.fill("Rua Teste");
    await inputNumber.fill("123");
    await inputComplement.fill("Apto 1");
    await inputDistrict.fill("Bairro Teste");
    await inputCity.fill("Curitiba");
    await inputState.click();
    await page
      .locator("#state-list")
      .getByText("Paraná", { exact: true })
      .click();
    await inputCountry.fill("Brasil");
    await inputReference.fill("Próximo ao shopping");
    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();

    const saveButton = page.locator("#btn-save");
    await expect(saveButton).toBeVisible();

    await page.route(
      "**/TestSite/register_test_site*",
      testSiteRequestMock.postTestSiteRegisterMock
    );
    await saveButton.click();
    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    page.route(
      "**/TestSite/get_test_sites_with_pagination?PageNumber=1&PageSize=10*",
      testSiteRequestMock.getTestSiteWithPaginationMockAfterRegistration
    );
    await expect(page).toHaveURL("http://localhost:3000/test/testSite");
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowTestSite = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowTestSite?.trim()).toBe("Teste criado");
    const firstRowAddress = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowAddress?.trim()).toBe("Rua Teste, 123");
    const firstRowCity = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowCity?.trim()).toBe("Curitiba");
  });

  // TESTE DE EDIÇÃO DE TEST SITE
  test("edit testSite", async ({ page }) => {
    await page.route(
      "**/TestSite/get_test_sites_with_pagination?PageNumber=1&PageSize=10*",
      testSiteRequestMock.getTestSiteWithPaginationMockAfterRegistration
    );
    await page.route(
      "**/TestSite/get_test_site_by_id?testSiteId=13**",
      testSiteRequestMock.testSiteGetByIdMock
    );

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("**/test/testSite/register?id=13"),
      editButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toHaveText("Cadastrar local de teste");

    const inputDescription = page.locator("#description-base");
    const inputPhone = page.locator("#phone-base");
    const inputZipCode = page.locator("#zipCode-base");
    const inputStreet = page.locator("#street-base");
    const inputNumber = page.locator("#number-base");
    const inputComplement = page.locator("#complement-base");
    const inputDistrict = page.locator("#district-base");
    const inputCity = page.locator("#city-base");
    const inputState = page.locator("#state-base");
    const inputCountry = page.locator("#country-base");
    const inputReference = page.locator("#reference-base");
    const inputStatus = page.locator("#status-base");

    await expect(inputDescription).toBeVisible();
    await expect(inputPhone).toBeVisible();
    await expect(inputZipCode).toBeVisible();
    await expect(inputStreet).toBeVisible();
    await expect(inputNumber).toBeVisible();
    await expect(inputComplement).toBeVisible();
    await expect(inputDistrict).toBeVisible();
    await expect(inputCity).toBeVisible();
    await expect(inputCountry).toBeVisible();
    await expect(inputReference).toBeVisible();
    await expect(inputState).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await expect(inputDescription).toHaveValue("Teste criado");
    await inputDescription.fill("Teste editado");

    await inputPhone.fill("(11) 11111-1111");
    await inputZipCode.fill("87654-321");
    await inputStreet.fill("Rua Editada");
    await inputNumber.fill("456");
    await inputComplement.fill("Bloco B");
    await inputDistrict.fill("Novo Bairro");
    await inputCity.fill("São Paulo");

    await inputState.click();
    await page
      .locator("#state-list")
      .getByText("São Paulo", { exact: true })
      .click();

    await inputCountry.fill("Brasil");
    await inputReference.fill("Em frente ao parque");

    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();

    const saveButton = page.locator("#btn-save");

    await page.route(
      "**/TestSite/update_test_site*",
      testSiteRequestMock.postTestSiteRegisterMock
    );

    await page.route(
      "**/TestSite/get_test_sites_with_pagination?PageNumber=1&PageSize=10*",
      testSiteRequestMock.getTestSiteWithPaginationMockAfterUpdate
    );

    await saveButton.click();

    await expect(page).toHaveURL("http://localhost:3000/test/testSite");

    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowTestSite = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowTestSite?.trim()).toBe("Teste editado");

    const firstRowAddress = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowAddress?.trim()).toBe("Rua Editada, 456");

    const firstRowCity = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowCity?.trim()).toBe("São Paulo");
  });
});
