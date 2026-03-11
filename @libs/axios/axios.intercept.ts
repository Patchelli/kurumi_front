import { getLocalStorageProperty } from "../../src/utils/localStorageProperty";
import { handleStatusHttpResponse } from "../../src/utils/handleStatusResponse";
import { IAxiosInstances } from "./axios.instances";

export const axiosIntercept = (instance: IAxiosInstances) => {
   Object.entries(instance).forEach(([_, builder]) => {
      builder.interceptors.request.use(
         async (config: any) => {
            if (config.headers.Authorization === undefined) {
               const accessToken =
                  getLocalStorageProperty("session", "accessToken") || "";
               config.headers.Authorization = `Bearer ${accessToken}`;
            }

            return config;
         },
         (error: any) => {
            return Promise.reject(error);
         }
      );

      builder.interceptors.response.use(
         async (response: any) => {
            return response;
         },
         (error: any) => {
            handleStatusHttpResponse(error.response);
            return Promise.reject(error);
         }
      );
   });
};
