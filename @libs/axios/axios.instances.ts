import { getLocalStorageProperty } from "../../src/utils/localStorageProperty";
import { AxiosBuilder } from "./axios.builder";
import { axiosIntercept } from "./axios.intercept";
import { AxiosInstance } from "axios";

export const baseUrl = import.meta.env.VITE_PUBLIC_API_URL;
export const baseUrlGateway = import.meta.env.VITE_PUBLIC_API_URL_GATEWAY;
const session = getLocalStorageProperty("session", "accessToken");

export interface IAxiosInstances {
  public: AxiosInstance;
  private: AxiosInstance;
  privateFile: AxiosInstance;
  privateGateway: AxiosInstance;
}

const instances: IAxiosInstances = {
  public: AxiosBuilder.build()
    .withUrl(baseUrl)
    .withDefaultHeader()
    .toDomain()
    .initInstance(),
  private: AxiosBuilder.build()
    .withUrl(baseUrl)
    .withHeaders({
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, PATCH, DELETE",
      Authorization: `Bearer ${session}`,
    })
    .haveCredentials()
    .toDomain()
    .initInstance(),
  privateFile: AxiosBuilder.build()
    .withUrl(baseUrl)
    .withHeaders({
      "Content-Type": "multipart/form-data",
      "Access-Control-Allow-Origin": "*",
      Authorization: `Bearer ${session}`,
    })
    .haveCredentials()
    .toDomain()
    .initInstance(),
  privateGateway: AxiosBuilder.build()
    .withUrl(baseUrlGateway)
    .withHeaders({
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS, PUT, PATCH, DELETE",
      Authorization: `Bearer ${session}`,
    })
    .haveCredentials()
    .toDomain()
    .initInstance(),
};

axiosIntercept(instances);

export { instances };
