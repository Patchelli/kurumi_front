import { logoutMethod } from "./logoutMethod";
import { toastMessage } from "./toastMessage";

export const handleStatusHttpResponse = (response: any) => {
  if (!response) {
    toastMessage("Não foi possível conectar à API. Verifique a conexão e tente novamente.", "error");
    return;
  }
  const status = response.status;

  switch (status) {
    case 400:
      toastMessage(
        Array.isArray(response.data) ? response.data[0]?.value ?? "Confira os dados informados."
          : response.data?.title ?? "Confira os dados informados.", "error");
      break;
    case 401:
      logoutMethod();
      break;
    case 403:
      window.location.href = `/not-authorized`;
      break;
    case 429:
      toastMessage(
        "Você ultrapassou o limite de requisições por minuto",
        "error"
      );
      break;
    default:
      toastMessage(
        `Ocorreu um erro inesperado, contacte o administrador - ${status}`,
        "error"
      );
      break;
  }
};
