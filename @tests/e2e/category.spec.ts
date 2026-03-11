import { test, expect } from "playwright/test";
import { categoryRequestMock } from "../mocks/request/categoryRequest.mock";
import { mockValidLogin } from "../mocks/request/authenticationRequest.mock";

test.beforeEach(async ({ page }) => {
  await page.route("**/Authentication/generate_access_token*", mockValidLogin);
  await page.route(
    "**/Category/get_categories_with_pagination?PageNumber=1&PageSize=10*",
    categoryRequestMock.getCategoriesWithPaginationMock
  );

  await page.goto("/voluntary/category");
});

test.describe("Category Page", () => {
  //////TESTE TABELA DE CATEGORIAS//////
  test("category page is visible", async ({ page }) => {
    const titleCategory = page.locator("#title");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Categorias`);
  });

  test("category table is visible", async ({ page }) => {
    const categoryTable = page.locator("#table-web");
    await expect(categoryTable).toBeVisible();
    const categoryTableBody = page.locator("#table-web > div:nth-child(2)");
    await expect(categoryTableBody).toBeVisible();
  });

  test("category table has items", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowOrder = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowOrder?.trim()).toBe("13131");

    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("111111");

    const firstRowSensitiveData = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowSensitiveData?.trim()).toBe("Não");

    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Voluntários");

    const statusSwitch = firstRow.locator("div:nth-child(5) span.is-checked");
    await expect(statusSwitch).toBeVisible();

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();
  });

  test("clicking on switch button opens inactivation modal", async ({
    page,
  }) => {
    // 1) Garante que a tabela possui 9 linhas
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    await page.route(
      "**/Category/activate_or_deactivate_category?categoryId=12",
      categoryRequestMock.activateOrInactivateCategoryMock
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
      "**/Category/get_categories_with_pagination?PageNumber=1&PageSize=10&Name=111111&VisualizationType=Volunteer&Organizer=13131&SensitiveData=false&Status=true*",
      categoryRequestMock.getCategoriesWithPaginationFilterMock
    );
    const inputCategory = page.locator("#input-category-base");
    const inputSensitiveData = page.locator("#select-sensitiveData-base");
    const inputVisualizationType = page.locator(
      "#select-visualizationType-base"
    );
    const inputStatus = page.locator("#select-status-base");
    const order = page.locator("#input-order-base");

    await expect(inputCategory).toBeVisible();
    await expect(inputSensitiveData).toBeVisible();
    await expect(inputVisualizationType).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(order).toBeVisible();

    await inputCategory.fill("111111");
    await order.fill("13131");

    await inputSensitiveData.click();
    await page.locator("#select-sensitiveData-list").getByText("Não").click();

    await inputVisualizationType.click();
    await page
      .locator("#select-visualizationType-list")
      .getByText("Voluntários")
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
    expect(firstRowCategory?.trim()).toBe("111111");
    const firstRowOrder = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowOrder?.trim()).toBe("13131");
    const firstRowSensitiveData = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowSensitiveData?.trim()).toBe("Não");
    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Voluntários");
    const statusSwitch = firstRow.locator("div:nth-child(5) span.is-checked");
    await expect(statusSwitch).toBeVisible();
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    const clearButton = page.locator("#btn-clear");
    await expect(clearButton).toBeVisible();
    await clearButton.click();
    await expect(inputCategory).toHaveValue("");
    await expect(order).toHaveValue("");
    await expect(inputSensitiveData).toHaveText("Selecione");
    await expect(inputVisualizationType).toHaveText("Selecione");
    await expect(inputStatus).toHaveText("Selecione");
    await expect(rows).toHaveCount(10);
  });

  test("clicking on new category button navigates to new category page", async ({
    page,
  }) => {
    const newCategoryButton = page.locator("#btn-new-category");
    await expect(newCategoryButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/voluntary/category/register"),
      newCategoryButton.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/category/register"
    );
    const titleCategory = page.locator("h2");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Cadastrar categoria`);
  });

  test("clicking on edit button navigates to edit page", async ({ page }) => {
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/voluntary/category/register?id=12"),
      editButton.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/category/register?id=12"
    );
  });

  //TESTE DE PAGINAÇÃO
  test("pagination is visible", async ({ page }) => {
    await expect(page.locator("div#pagination-category")).toBeVisible();
  });
  test("clicking on next page button changes page", async ({ page }) => {
    await page.route(
      "**/Category/get_categories_with_pagination?PageNumber=2&PageSize=10*",
      categoryRequestMock.getCategoriesWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-category #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("testePageTwo");
  });

  test("clicking on previous page button changes page", async ({ page }) => {
    await page.route(
      "**/Category/get_categories_with_pagination?PageNumber=2&PageSize=10*",
      categoryRequestMock.getCategoriesWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-category #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rowsPage2 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage2).toHaveCount(1);
    const firstRowPage2 = rowsPage2.first();
    const textPage2 = await firstRowPage2.locator("div").nth(0).textContent();
    expect(textPage2?.trim()).toBe("testePageTwo");

    await page.route(
      "**/Category/get_categories_with_pagination?PageNumber=1&PageSize=10*",
      categoryRequestMock.getCategoriesWithPaginationMock
    );

    const prevButton = page.locator(
      "#pagination-category #pagination-btn-prev"
    );
    await expect(prevButton).toBeEnabled();
    await prevButton.click();

    const rowsPage1 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage1).toHaveCount(10);
    const firstRowPage1 = rowsPage1.first();
    const textPage1 = await firstRowPage1.locator("div").nth(0).textContent();
    expect(textPage1?.trim()).toBe("111111");
  });

  //TESTE DE CRIAÇÃO DE CATEGORIA
  test("category creation category", async ({ page }) => {
    const newCategoryButton = page.locator("#btn-new-category");
    await expect(newCategoryButton).toBeVisible();
    await Promise.all([
      page.waitForURL("/voluntary/category/register"),
      newCategoryButton.click(),
    ]);

    const titleCategory = page.locator("h2");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Cadastrar categoria`);

    const inputName = page.locator("#name-base");
    const inputOrganizer = page.locator("#organizer-base");
    const inputVisualizationType = page.locator("#visualizationType-base");
    const inputDescription = page.locator("#description-base");
    const inputStatus = page.locator("#status-base");
    const inputSensitiveData = page.locator("#sensitiveData-base");

    await expect(inputName).toBeVisible();
    await expect(inputOrganizer).toBeVisible();
    await expect(inputVisualizationType).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(inputDescription).toBeVisible();

    await expect(inputSensitiveData).toBeVisible();
    await expect(inputSensitiveData).not.toBeChecked();

    await inputName.fill("Teste");
    await inputOrganizer.fill("123");
    await inputVisualizationType.click();
    await page
      .locator("#visualizationType-list")
      .getByText("Voluntários")
      .click();
    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();
    await inputDescription.fill("Teste de descrição");
    await inputSensitiveData.check();
    await expect(inputSensitiveData).toBeChecked();

    const saveButton = page.locator("#btn-save");
    await expect(saveButton).toBeVisible();

    page.route(
      "**/Category/register_category*",
      categoryRequestMock.postCategoryRegisterMock
    );
    await saveButton.click();
    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    page.route(
      "**/Category/get_categories_with_pagination?PageNumber=1&PageSize=10*",
      categoryRequestMock.getCategoriesWithPaginationMockAfterRegistration
    );
    await expect(page).toHaveURL("http://localhost:3000/voluntary/category");
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste");
    const firstRowOrder = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowOrder?.trim()).toBe("123");
    const firstRowSensitiveData = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowSensitiveData?.trim()).toBe("Sim");
    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Voluntários");
  });

  //TESTE DE EDiÇAO DE CATEGORIA
  test("category edit category", async ({ page }) => {
    await page.route(
      "**/Category/get_categories_with_pagination?PageNumber=1&PageSize=10*",
      categoryRequestMock.getCategoriesWithPaginationMockAfterRegistration
    );
    await page.route(
      "**/Category/get_category_by_id?**",
      categoryRequestMock.categoryGetByIdMock
    );

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("**/voluntary/category/register?id=16"),
      editButton.click(),
    ]);

    const titleCategory = page.locator("h2");
    await expect(titleCategory).toHaveText("Cadastrar categoria");

    const inputName = page.locator("#name-base");
    const inputOrganizer = page.locator("#organizer-base");
    const inputVisualizationType = page.locator("#visualizationType-base");
    const inputDescription = page.locator("#description-base");
    const inputStatus = page.locator("#status-base");
    const inputSensitiveData = page.locator("#sensitiveData-base");

    await expect(inputName).toBeVisible();
    await expect(inputOrganizer).toBeVisible();
    await expect(inputSensitiveData).toBeVisible();
    await expect(inputStatus).toBeVisible();
    await expect(inputDescription).toBeVisible();
    await expect(inputVisualizationType).toBeVisible();

    await expect(inputName).toHaveValue("Teste");
    await expect(inputOrganizer).toHaveValue("123");
    await expect(inputDescription).toHaveValue("TesteDescription");
    await expect(inputSensitiveData).toBeVisible();
    await expect(inputSensitiveData).toBeChecked();
    await expect(inputStatus).toHaveText("Ativo");
    await expect(inputVisualizationType).toHaveText("Voluntários");

    await inputName.fill("Teste Editado");
    await inputOrganizer.fill("123456");
    await inputVisualizationType.click();
    await page
      .locator("#visualizationType-list")
      .getByText("Painelista")
      .click();
    await inputStatus.click();
    await page
      .locator("#status-list")
      .getByText("Ativo", { exact: true })
      .click();
    await inputDescription.fill("Teste de descrição editada");
    await inputSensitiveData.uncheck();
    await expect(inputSensitiveData).not.toBeChecked();
    await expect(inputSensitiveData).toBeVisible();

    const saveButton = page.locator("#btn-save");

    await page.route(
      "**/Category/update_category*",
      categoryRequestMock.postCategoryRegisterMock
    );
    await page.route(
      "**/Category/get_categories_with_pagination?PageNumber=1&PageSize=10*",
      categoryRequestMock.getCategoriesWithPaginationMockAfterUpdate
    );

    await saveButton.click();

    await expect(page).toHaveURL("http://localhost:3000/voluntary/category");

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    const firstRow = rows.first();

    const firstRowCategory = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowCategory?.trim()).toBe("Teste Editado");

    const firstRowSensitiveData = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowSensitiveData?.trim()).toBe("Não");

    const firstRowVisualizationType = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowVisualizationType?.trim()).toBe("Painelista");
  });
});
