import { IAxiosInstances } from "@axios/axios.instances";
import { AxiosRequestConfig, Method } from "axios";

export interface IClientRequest {
   url: string;
   body?: unknown;
   method: Method;
   instanceType?: keyof IAxiosInstances;
   sucessAlert?: booleanean;
   textAlert?: string;
   axiosConfig?: AxiosRequestConfig;
}
