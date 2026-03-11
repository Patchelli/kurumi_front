import { test, expect } from "playwright/test";
import { mockValidLogin } from "../mocks/request/authenticationRequest.mock";
import { userRequestMock } from "../mocks/request/user.mock";
import { notificationRequestMock } from "../mocks/request/generalNotification.mock";

test.beforeEach(async ({ page }) => {
  await page.route("**/Authentication/generate_access_token*", mockValidLogin);
  await page.route(
    "**/Notification/get_notifications_with_pagination?PageNumber=1&PageSize=10*",
    notificationRequestMock.getNotificationWithPaginationMock
  );

  await page.goto("/voluntary/generalNotification");
});

test.describe("Notification Page", () => {
  //////TESTE TABELA//////
  test("notification page is visible", async ({ page }) => {
    const title = page.locator("#title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Notificações gerais`);
  });

  test("notification table is visible", async ({ page }) => {
    const table = page.locator("#table-web");
    await expect(table).toBeVisible();
    const tableBody = page.locator("#table-web > div:nth-child(2)");
    await expect(tableBody).toBeVisible();
  });

  test("notification table has items", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstTitle = await firstRow.locator("div").nth(0).textContent();
    expect(firstTitle?.trim()).toBe("Teste 1");

    const firstText = await firstRow.locator("div:nth-child(2)").textContent();
    expect(firstText?.trim()).toBe("Teste 1");

    const firstCreator = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstCreator?.trim()).toBe("Igor Seven");

    const firstSendDate = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstSendDate?.trim()).toBe("07/06/2025");

    const firstSendStatus = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstSendStatus?.trim()).toBe("Aguardando envio");

    const removeButton = page.locator(".icon-remove").first();
    await expect(removeButton).toBeVisible();

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();
  });

  test("clicking on delete button", async ({ page }) => {
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    await page.route(
      "**/Notification/delete_notification?notificationId=1*",
      notificationRequestMock.deleteNotificationMock
    );

    // 2) Clica no switch da primeira linha
    const buttonRemove = rows.first().locator(".icon-remove");
    await buttonRemove.click();

    // 3) Seleciona somente o modal visível
    const modal = page.locator("#modal-inativation:visible").first();
    await expect(modal).toBeVisible();

    // 4) Verifica conteúdo do modal
    await expect(modal.locator("h1")).toHaveText("Confirmar exclusão");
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
      "**/Notification/get_notifications_with_pagination?PageNumber=1&PageSize=10&Name=Teste+1&NotificationText=Teste+1&UserName=Igor+Seven&SendDate=2025-06-07&Status=Awaiting*",
      notificationRequestMock.getNotificationWithPaginationFilterMock
    );

    const inputName = page.locator("#input-name-base");
    const inputNotificationText = page.locator("#input-notificationText-base");
    const inputUserName = page.locator("#input-userName-base");
    const inputSendDate = page.locator("#input-sendDate-base");
    const inputStatus = page.locator("#select-status-base");

    await expect(inputName).toBeVisible();
    await expect(inputNotificationText).toBeVisible();
    await expect(inputUserName).toBeVisible();
    await expect(inputSendDate).toBeVisible();
    await expect(inputStatus).toBeVisible();

    await inputName.fill("Teste 1");
    await inputNotificationText.fill("Teste 1");
    await inputUserName.fill("Igor Seven");
    await inputSendDate.fill("07062025");

    await expect(inputStatus).toBeVisible();
    await inputStatus.click();
    await page
      .locator("#select-status-list")
      .getByText("Aguardando envio", { exact: true })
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
    expect(firstRowLogin?.trim()).toBe("Teste 1");
    const firstRowEmail = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowEmail?.trim()).toBe("Igor Seven");

    const firstRowIdentifier = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowIdentifier?.trim()).toBe("07/06/2025");

    const firstRowProfile = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowProfile?.trim()).toBe("Aguardando envio");

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    const clearButton = page.locator("#btn-clear");
    await expect(clearButton).toBeVisible();
    await clearButton.click();
    // Verificações após limpar (corrigidas)
    await expect(inputName).toHaveValue("");
    await expect(inputNotificationText).toHaveValue("");
    await expect(inputUserName).toHaveValue("");
    await expect(inputSendDate).toHaveValue("");
    await expect(page.locator("#select-status-base")).toHaveText("Selecione");
    await expect(rows).toHaveCount(10);
  });

  test("clicking on new notification button navigates to new notification page", async ({
    page,
  }) => {
    const buttonNew = page.locator("#btn-new");
    await expect(buttonNew).toBeVisible();

    await Promise.all([
      page.waitForURL("/voluntary/generalNotification/register"),
      buttonNew.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/generalNotification/register"
    );
    const titleCategory = page.locator("#title");
    await expect(titleCategory).toBeVisible();
    await expect(titleCategory).toHaveText(`Notificação`);
  });

  test("clicking on edit button navigates to edit page", async ({ page }) => {
    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await Promise.all([
      page.waitForURL("/voluntary/generalNotification/register?id=1"),
      editButton.click(),
    ]);

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/generalNotification/register?id=1"
    );
  });

  //TESTE DE PAGINAÇÃO
  test("pagination is visible", async ({ page }) => {
    await expect(
      page.locator("div#pagination-general-notification")
    ).toBeVisible();
  });

  test("clicking on next page button changes page", async ({ page }) => {
    await page.route(
      "**/Notification/get_notifications_with_pagination?PageNumber=2&PageSize=10*",
      notificationRequestMock.getNotificationWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-general-notification #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(1);
    const firstRow = rows.first();
    const firstRowName = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowName?.trim()).toBe("Teste 11");
  });

  test("clicking on previous page button changes page", async ({ page }) => {
    await page.route(
      "**/Notification/get_notifications_with_pagination?PageNumber=2&PageSize=10*",
      notificationRequestMock.getNotificationWithPaginationMockTwo
    );

    const nextPageButton = page.locator(
      "#pagination-general-notification #pagination-btn-next"
    );
    await expect(nextPageButton).toBeVisible();
    await nextPageButton.click();

    const rowsPage2 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage2).toHaveCount(1);
    const firstRowPage2 = rowsPage2.first();
    const textPage2 = await firstRowPage2.locator("div").nth(0).textContent();
    expect(textPage2?.trim()).toBe("Teste 11");

    await page.route(
      "**/Notification/get_notifications_with_pagination?PageNumber=1&PageSize=10*",
      notificationRequestMock.getNotificationWithPaginationMock
    );

    const prevButton = page.locator(
      "#pagination-general-notification #pagination-btn-prev"
    );
    await expect(prevButton).toBeEnabled();
    await prevButton.click();

    const rowsPage1 = page.locator("#table-web .grid.border-t");
    await expect(rowsPage1).toHaveCount(10);
    const firstRowPage1 = rowsPage1.first();
    const textPage1 = await firstRowPage1.locator("div").nth(0).textContent();
    expect(textPage1?.trim()).toBe("Teste 1");
  });

  //TESTE DE CRIAÇÃO
  test("create notification", async ({ page, context }) => {
    const newButton = page.locator("#btn-new");
    await context.addCookies([
      {
        name: "userName",
        value: encodeURIComponent("Igor Seven"),
        domain: "localhost",
        path: "/",
        secure: true,
        sameSite: "Lax",
        expires: Math.floor(Date.now() / 1000) + 3600,
      },
      {
        name: "userId",
        value: "123",
        domain: "localhost",
        path: "/",
        secure: true,
        sameSite: "Lax",
        expires: Math.floor(Date.now() / 1000) + 3600,
      },
    ]);
    await expect(newButton).toBeVisible();
    await Promise.all([
      page.waitForURL("/voluntary/generalNotification/register"),
      newButton.click(),
    ]);
    await page.route(
      "**/Filter/get_filter?search=tes*",
      notificationRequestMock.getFilter
    );

    await page.route(
      "**/TestSite/get_all_test_sites*",
      notificationRequestMock.getAllTestSitesMock
    );

    const title = page.locator("h2");
    await expect(title).toBeVisible();
    await expect(title).toHaveText(`Notificação`);
    const inputUserName = page.locator("#userName-base");
    const inputName = page.locator("#name-base");
    const inputTestSite = page.locator("#testSiteId-base");
    const inputSendDate = page.locator("#sendDateDate-base");
    const inputSendTime = page.locator("#sendDateTime-base");
    const inputPerfil = page.locator("#volunteerTypes-base");
    const inputConditions = page.locator("#volunteerConditions-base");
    const inputStatusVolunteer = page.locator("#volunteerStatus-base");
    const inputNotificationText = page.locator("#notificationText-base");
    const inputCharacteristics = page.locator("#filters");
    const inputPainelist = page.locator("#panelist-base");
    const inputFinalAge = page.locator("#finalAge-base");
    const inputInitialAge = page.locator("#initialAge-base");

    await expect(inputName).toBeVisible();
    await expect(inputUserName).toBeVisible();
    await expect(inputUserName).toHaveValue("Igor Seven");
    await expect(inputTestSite).toBeVisible();
    await expect(inputSendDate).toBeVisible();
    await expect(inputSendTime).toBeVisible();
    await expect(inputPerfil).toBeVisible();
    await expect(inputNotificationText).toBeVisible();
    await expect(inputCharacteristics).toBeVisible();
    await expect(inputConditions).toBeVisible();
    await expect(inputStatusVolunteer).toBeVisible();
    await expect(inputPainelist).toBeVisible();
    await expect(inputInitialAge).toBeVisible();
    await expect(inputFinalAge).toBeVisible();

    await inputName.fill("Teste criado");
    await page.locator("#testSiteId-base").click();
    await page
      .locator("#testSiteId-list")
      .getByText("Teste local", { exact: true })
      .click();

    await inputSendDate.fill("06/01/2026");
    await inputSendTime.fill("12:00");
    await inputPerfil.click();
    await page
      .locator("#volunteerTypes-list")
      .getByText("Externo", { exact: true })
      .click();
    await inputConditions.click();
    await page
      .locator("#volunteerConditions-list")
      .getByText("Apto", { exact: true })
      .click();
    await inputStatusVolunteer.click();
    await page
      .locator("#volunteerStatus-list")
      .getByText("Ativos", { exact: true })
      .click();

    await inputPainelist.click();
    await page
      .locator("#panelist-list")
      .getByText("Sim", { exact: true })
      .click();

    await inputInitialAge.fill("11/11/2000");
    await inputFinalAge.fill("11/11/2023");
    await inputCharacteristics.click();
    await inputCharacteristics.fill("tes");
    await page
      .locator("#filters-list")
      .getByText("teste 1", { exact: true })
      .click();
    await inputNotificationText.fill("Texto da notificação");

    const saveButton = page.locator("#btn-save");
    await expect(saveButton).toBeVisible();

    await page.route(
      "**/Notification/register_notification*",
      notificationRequestMock.postNotificationRegisterMock
    );
    await saveButton.click();
    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    page.route(
      "**/Notification/get_notifications_with_pagination?PageNumber=1&PageSize=10*",
      notificationRequestMock.getNotificationWithPaginationMockAfterRegistration
    );
    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/generalNotification"
    );
    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();

    const firstRowName = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowName?.trim()).toBe("Teste criado");
    const firstRowText = await firstRow
      .locator("div:nth-child(2)")
      .textContent();
    expect(firstRowText?.trim()).toBe("Teste notificaçao");
    const firstRowCreator = await firstRow
      .locator("div:nth-child(3)")
      .textContent();
    expect(firstRowCreator?.trim()).toBe("Igor Seven");
    const firstRowSendDate = await firstRow
      .locator("div:nth-child(4)")
      .textContent();
    expect(firstRowSendDate?.trim()).toBe("07/06/2025");
    const firstRowStatus = await firstRow
      .locator("div:nth-child(5)")
      .textContent();
    expect(firstRowStatus?.trim()).toBe("Aguardando envio");
  });

  //TESTE DE EDIÇÃO
  test("edit notification", async ({ page, context }) => {
    await context.addCookies([
      {
        name: "userName",
        value: encodeURIComponent("Igor Seven"),
        domain: "localhost",
        path: "/",
        secure: true,
        sameSite: "Lax",
        expires: Math.floor(Date.now() / 1000) + 3600,
      },
      {
        name: "userId",
        value: "123",
        domain: "localhost",
        path: "/",
        secure: true,
        sameSite: "Lax",
        expires: Math.floor(Date.now() / 1000) + 3600,
      },
    ]);

    await page.route(
      "**/Notification/get_notifications_with_pagination?PageNumber=1&PageSize=10*",
      notificationRequestMock.getNotificationWithPaginationMockAfterRegistration
    );

    await page.goto("http://localhost:3000/voluntary/generalNotification");

    const editButton = page.locator(".icon-edit").first();
    await expect(editButton).toBeVisible();

    await page.route(
      "**/Notification/get_notification_by_id?notificationId=12",
      notificationRequestMock.getByIdNotificationMock
    );

    await Promise.all([
      page.waitForURL("/voluntary/generalNotification/register?id=12"),
      editButton.click(),
    ]);

    await page.route(
      "**/Filter/get_filter?search=t*",
      notificationRequestMock.getFilter
    );

    await page.route(
      "**/TestSite/get_all_test_sites*",
      notificationRequestMock.getAllTestSitesMock
    );

    const inputName = page.locator("#name-base");
    const inputNotificationText = page.locator("#notificationText-base");

    await expect(inputName).toBeVisible();
    await expect(inputNotificationText).toBeVisible();

    await expect(inputName).toHaveValue("Teste criado");
    await expect(inputNotificationText).toHaveValue("Teste notificaçao");

    await inputName.fill("Teste editado");
    await inputNotificationText.fill("Texto editado");

    await page.route(
      "**/Notification/update_notification*",
      notificationRequestMock.postNotificationUpdateMock
    );

    const saveButton = page.locator("#btn-save");
    await saveButton.click();

    await page.route(
      "**/Notification/get_notifications_with_pagination?PageNumber=1&PageSize=10*",
      notificationRequestMock.getNotificationWithPaginationMockAfterUpdate
    );

    const message = page.locator("text=A ação foi realizada com sucesso.");
    await expect(message).toBeVisible();

    await expect(page).toHaveURL(
      "http://localhost:3000/voluntary/generalNotification"
    );

    const rows = page.locator("#table-web .grid.border-t");
    await expect(rows).toHaveCount(10);

    const firstRow = rows.first();
    const firstRowName = await firstRow.locator("div").nth(0).textContent();
    expect(firstRowName?.trim()).toBe("Teste editado");
  });
});
