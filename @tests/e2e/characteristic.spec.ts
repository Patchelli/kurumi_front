import { test, expect } from "playwright/test";
import { mockValidLogin } from "../mocks/request/authenticationRequest.mock";
import { characteristicRequestMock } from "../mocks/request/characteristic.mock";

test.beforeEach(async ({ page }) => {
  await page.route("**/Authentication/generate_access_token*", mockValidLogin);
  await page.route(
    "**/Characteristic/get_characteristics_with_pagination?PageNumber=1&PageSize=10*",
    characteristicRequestMock.getCharacteristicWithPaginationMock
  );
  await page.route(
    "**/Category/get_all_categories?description=T*",
    characteristicRequestMock.getCategoryNameForAutoComplete
  );

  await page.goto("/voluntary/characteristics");
});

test.describe("Characteristic Page", () => {
  //////TESTE TABELA DE CATEGORIAS//////
  test("characteristic page is visible", async ({ page }) => {
    const title = page.locator("#title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Características`);
  });

  test("characteristic table is visible", async ({ page }) => {
    const table = page.locator("#table-web");
    await expect(table).toBeVisible();
    const tableBody = page.locator("#table-web > div:nth-child(2)");
    await expect(tableBody).toBeVisible();
  });

  test("characteristic table has items", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste Category");

    const firstRowCharacteristic = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowCharacteristic?.trim()).toBe("Teste 1");

    const firstRowFieldType = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowFieldType?.trim()).toBe("Multipla escolha");

    const firstRowVisualization = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualization?.trim()).toBe("Voluntários");

    const firstRowRequired = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowRequired?.trim()).toBe("Sim");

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
      "**/Characteristic/activate_or_deactivate_characteristic?characteristicId=1",
      characteristicRequestMock.activateOrInactivateCharacteristicMock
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
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=1&PageSize=10&Name=Teste+1&CategoryName=Teste+Category&FieldType=MultipleChoice&VisualizationType=Volunteer&RequiredField=true&Status=true",

      characteristicRequestMock.getCharacteristicWithPaginationFilterMock
    );

    const inputCategory = page.locator("#selectcategoryName");
    const inputCharacteristic = page.locator("#input-name-base");
    const inputFieldType = page.locator("#select-fieldType-base");
    const inputVisualizationType = page.locator(
      "#select-visualizationType-base"
    );
    const inputRequired = page.locator("#select-requiredField-base");
    const inputStatus = page.locator("#select-status");

    await expect(inputCategory).toBeVisible();
    await expect(inputCharacteristic).toBeVisible();
    await expect(inputFieldType).toBeVisible();
    await expect(inputVisualizationType).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(inputRequired).toBeVisible();
    await expect(inputCategory).toBeVisible();

    await inputCategory.click();
    await inputCategory.fill("Tes");

    // Aguarda o dropdown aparecer (elemento com role "option" ou id específico)
    const dropdown = page.locator("#selectcategoryName-list");
    await expect(dropdown).toBeVisible();

    // Aguarda a opção certa aparecer dentro do dropdown
    const optionCategory = dropdown.locator("p:has-text('Teste Category')");
    await expect(optionCategory).toBeVisible();

    // // Clica na opção
    await optionCategory.click();

    await inputCharacteristic.fill("Teste 1");

    // 1. Clica para abrir o dropdown
    await inputFieldType.click();

    // 2. Espera o dropdown ficar visível (remove a classe hidden)
    await expect(page.locator("#select-fieldType-list")).toBeVisible();

    // 3. Localiza a opção específica - observe a estrutura exata
    const option = page.locator(
      '#select-fieldType-list div:has-text("Multipla escolha")'
    );
    await expect(option).toBeVisible();

    // 4. Clica na opção - pode precisar de um pequeno delay
    await option.click({ force: true });

    await inputVisualizationType.click();
    await page
      .locator("#select-visualizationType-list")
      .getByText("Voluntários", { exact: true })
      .click();
    await inputRequired.click();
    await page
      .locator("#select-requiredField-list")
      .getByText("Sim", { exact: true })
      .click();

    await inputStatus.click();
    await page.getByText("Ativo", { exact: true }).click();

    const searchButton = page.locator("#btn-filter");
    await expect(searchButton).toBeVisible();
    await searchButton.click();

    const rows = page.locator("#table-web .grid.border-t");

    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste Category");

    const firstRowCharacteristic = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowCharacteristic?.trim()).toBe("Teste 1");

    const firstRowFieldType = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowFieldType?.trim()).toBe("Multipla escolha");

    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Voluntários");

    const firstRowRequired = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowRequired?.trim()).toBe("Sim");

    const statusSwitch = firstRow.locator("div:nth-child(6) span.is-checked");
    await expect(statusSwitch).toBeVisible();
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    const clearButton = page.locator("#btn-clear");
    await expect(clearButton).toBeVisible();
    await clearButton.click();
    // Verificações após limpar (corrigidas)
    await expect(inputCharacteristic).toHaveValue("");
    await expect(inputCategory).toHaveValue("");
    await expect(inputFieldType).toHaveText("Selecione");
    await expect(inputVisualizationType).toHaveText("Selecione");
    await expect(inputRequired).toHaveText("Selecione");
    await expect(page.locator("#select-status-base")).toHaveText("Selecione");
    await expect(rows).toHaveCount(10);
  });

  test("clicking on new characteristic button navigates to new characteristic page", async ({
    page,
  }) => {
    const buttonNew = page.locator("#btn-new");
    await expect(buttonNew).toBeVisible();

    await Promise.all([
      page.waitForURL("/voluntary/characteristics/register"),
      buttonNew.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/characteristics/register"
    );
    const titleCategory = page.locator("h2");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Cadastrar característica`);
  });

  test("clicking on edit button navigates to edit page", async ({ page }) => {
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/voluntary/characteristics/register?id=1"),
      editButton.click(),
    ]);

    await expect(page).toHaveURL("/voluntary/characteristics/register?id=1");
  });

  //TESTE DE PAGINAÇÃO
  test("pagination is visible", async ({ page }) => {
    await expect(page.locator("div#pagination-characteristic")).toBeVisible();
  });

  test("clicking on next page button changes page", async ({ page }) => {
    await page.route(
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=2&PageSize=10*",
      characteristicRequestMock.getCharacteristicWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-characteristic #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste Category");
  });

  test("clicking on previous page button changes page", async ({ page }) => {
    await page.route(
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=2&PageSize=10*",
      characteristicRequestMock.getCharacteristicWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-characteristic #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rowsPage2 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage2).toHaveCount(1);
    const firstRowPage2 = rowsPage2.first();
    const textPage2 = await firstRowPage2.locator("div").nth(0).textContent();
    expect(textPage2?.trim()).toBe("Teste Category");

    await page.route(
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=1&PageSize=10*",
      characteristicRequestMock.getCharacteristicWithPaginationMock
    );

    const prevButton = page.locator(
      "#pagination-characteristic #pagination-btn-prev"
    );
    await expect(prevButton).toBeEnabled();
    await prevButton.click();

    const rowsPage1 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage1).toHaveCount(10);
    const firstRowPage1 = rowsPage1.first();
    const textPage1 = await firstRowPage1.locator("div").nth(0).textContent();
    expect(textPage1?.trim()).toBe("Teste Category");
  });

  //TESTE DE CRIAÇÃO
  test("creation characteristic", async ({ page }) => {
    const newButton = page.locator("#btn-new");
    await expect(newButton).toBeVisible();
    await Promise.all([
      page.waitForURL("/voluntary/characteristics/register"),
      newButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Cadastrar característica`);

    const inputName = page.locator("#name-base");
    const inputCategory = page.locator("#categoryId");
    const inputOrganizer = page.locator("#organizer-base");
    const inputVisualizationType = page.locator("#visualizationType-base");
    const inputStatus = page.locator("#status-base");
    const inputReport = page.locator("#report-base");
    const inputDescription = page.locator("#description-base");
    const inputFieldType = page.locator("#fieldType-base");
    const inputRequired = page.locator("#requiredField-base");
    const inputQuestionDescription = page.locator("#questionDescription-base");

    await expect(inputName).toBeVisible();
    await expect(inputCategory).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(inputOrganizer).toBeVisible();
    await expect(inputVisualizationType).toBeVisible();
    await expect(inputDescription).toBeVisible();
    await expect(inputFieldType).toBeVisible();
    await inputFieldType.click();
    await page
      .locator("#fieldType-list")
      .getByText("Texto livre", { exact: true })
      .click();
    await expect(inputRequired).not.toBeChecked();
    await expect(inputQuestionDescription).toBeVisible();
    await expect(inputReport).not.toBeChecked();

    await inputName.fill("Teste criado");
    await inputCategory.click();
    await inputCategory.fill("Tes");
    await page
      .locator("#categoryId-list")
      .getByText("Teste Category", { exact: true })
      .click();

    await inputOrganizer.fill("123456");
    await inputVisualizationType.click();
    await page
      .locator("#visualizationType-list")
      .getByText("Painelista")
      .click();

    await inputDescription.fill("Teste de descrição");
    await inputQuestionDescription.fill("Teste de descrição");

    await expect(inputRequired).not.toBeChecked();
    await expect(inputReport).not.toBeChecked();

    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();
    await inputReport.check();
    await expect(inputReport).toBeChecked();
    await inputRequired.check();
    await expect(inputRequired).toBeChecked();

    const saveButton = page.locator("#btn-save");
    await expect(saveButton).toBeVisible();

    await page.route(
      "**/Characteristic/register_characteristic*",
      characteristicRequestMock.postCharacteristicRegisterMock
    );
    await saveButton.click();
    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    page.route(
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=1&PageSize=10*",
      characteristicRequestMock.getCharacteristicWithPaginationMockAfterRegistration
    );
    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/characteristics"
    );
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste Category");
    const firstRowName = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowName?.trim()).toBe("Teste criado");
    const firstRowFieldType = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowFieldType?.trim()).toBe("Texto livre");
    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Painelista");
    const firstRowRequired = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowRequired?.trim()).toBe("Sim");
  });

  //TESTE DE EDiÇAO
  test("edit characteristic", async ({ page }) => {
    await page.route(
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=1&PageSize=10*",
      characteristicRequestMock.getCharacteristicWithPaginationMockAfterRegistration
    );
    await page.route(
      "**/Characteristic/get_characteristic_by_id?characteristicId=11**",

      characteristicRequestMock.getCharacteristicByIdMock
    );

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("**/voluntary/characteristics/register?id=11"),
      editButton.click(),
    ]);

    const title = page.locator("h2");
    await expect(title).toHaveText("Cadastrar característica");

    const inputName = page.locator("#name-base");
    const inputCategory = page.locator("#categoryId");
    const inputOrganizer = page.locator("#organizer-base");
    const inputVisualizationType = page.locator("#visualizationType-base");
    const inputStatus = page.locator("#status-base");
    const inputReport = page.locator("#report-base");
    const inputDescription = page.locator("#description-base");
    const inputFieldType = page.locator("#fieldType-base");
    const inputRequired = page.locator("#requiredField-base");
    const inputQuestionDescription = page.locator("#questionDescription-base");

    await expect(inputName).toBeVisible();
    await expect(inputCategory).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(inputOrganizer).toBeVisible();
    await expect(inputVisualizationType).toBeVisible();
    await expect(inputDescription).toBeVisible();
    await expect(inputFieldType).toBeVisible();
    await inputFieldType.click();
    await page
      .locator("#fieldType-list")
      .getByText("Texto livre", { exact: true })
      .click();
    await expect(inputRequired).toBeChecked();
    await expect(inputQuestionDescription).toBeVisible();
    await expect(inputReport).toBeChecked();

    await inputName.fill("Teste editado");

    await inputOrganizer.fill("1234567");
    await inputVisualizationType.click();
    await page
      .locator("#visualizationType-list")
      .getByText("Voluntários", { exact: true })
      .click();

    await inputDescription.fill("Teste de descrição editado");
    await inputQuestionDescription.fill("Teste de descrição editado");

    await expect(inputRequired).toBeChecked();
    await expect(inputReport).toBeChecked();

    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();
    await inputReport.check();
    await expect(inputReport).toBeChecked();
    await inputRequired.check();
    await expect(inputRequired).toBeChecked();

    const saveButton = page.locator("#btn-save");

    await page.route(
      "**/Characteristic/update_characteristic*",
      characteristicRequestMock.postCharacteristicRegisterMock
    );
    await page.route(
      "**/Characteristic/get_characteristics_with_pagination?PageNumber=1&PageSize=10*",
      characteristicRequestMock.getCharacteristicWithPaginationMockAfterUpdate
    );

    await saveButton.click();

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/characteristics"
    );

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    const firstRow = rows.first();

    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste Category");

    const firstRowName = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowName?.trim()).toBe("Teste editado");

    const firstRowFieldType = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowFieldType?.trim()).toBe("Texto livre");

    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Painelista");

    const firstRowRequired = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowRequired?.trim()).toBe("Sim");
  });
});
