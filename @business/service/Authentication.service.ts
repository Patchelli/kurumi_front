import { TAuthenticationResponse } from "@business/dto/response/authentication.response";
import { TAuthenticationRequest } from "@business/dto/request/authentication.request";
import { clientRequest } from "./base/httpHandler.service";
import { instances } from "@libs/axios/axios.instances";
import { getTokenLanguage } from "@src/utils/localStorageProperty";
import i18n from "@src/i18n";

async function generateAccessToken(
  data: TAuthenticationRequest
): Promise<TAuthenticationResponse> {
  return clientRequest<TAuthenticationResponse>({
    url: "Authentication/generate_access_token",
    method: "post",
    sucessAlert: true,
    textAlert: "Login realizado com sucesso",
    body: data,
  }).then((res) => {
    localStorage.setItem("session", JSON.stringify(res));
    const lang = getTokenLanguage();
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang); 
    instances.private.defaults.headers.common["Authorization"] =
      `Bearer ${res.accessToken}`;
    instances.privateFile.defaults.headers.common["Authorization"] =
      `Bearer ${res.accessToken}`;

    return res;
  });
}

async function refreshAccessToken(
  data: TAuthenticationRequest
): Promise<TAuthenticationResponse> {
  return clientRequest<TAuthenticationResponse>({
    url: "Authentication/update_access_token",
    method: "post",
  });
}

  async function registerAsPublisherWithGoogle(
    credential: string
  ): Promise<TAuthenticationResponse> {
    return clientRequest<TAuthenticationResponse>({
      url: `auth/google/register_as_publisher`,
      method: "post",
      sucessAlert: true,
      textAlert: "Cadastro realizado com sucesso",
      body: { 
        credential,
        systemOrigin: import.meta.env.VITE_SYSTEM_ORIGIN 
      },
    }).then((res) => {
      localStorage.setItem("session", JSON.stringify(res));
      instances.private.defaults.headers.common["Authorization"] =
        `Bearer ${res.accessToken}`;
      instances.privateFile.defaults.headers.common["Authorization"] =
        `Bearer ${res.accessToken}`;
      return res;
    });
  }

  export const authenticationService = {
    generateAccessToken,
    refreshAccessToken,
    registerAsPublisherWithGoogle, 
  };
