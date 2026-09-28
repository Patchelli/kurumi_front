import { IClientRequest } from "@interfaces/httpHandlerService.interface";
import { toastMessage } from "../../../src/utils/toastMessage";
import { alert } from "../../../src/extensions/messages";
import { instances } from "@axios/axios.instances";
import { AxiosRequestConfig } from "axios";

export async function clientRequest<R>({
   url,
   body,
   method,
   sucessAlert = false,
   instanceType = "private",
   textAlert,
   axiosConfig,
}: IClientRequest): Promise<R> {
   const instance = instances[instanceType];
   const config: AxiosRequestConfig = {
      ...axiosConfig,
      method,
   };

   if (body) {
      config.data = body;
   }

   try {
      const response = await instance(url, config);
      const data = response.data;

      if (sucessAlert) {
         toastMessage(textAlert ?? alert.requesterSuccess, "success");
      }

      return data as R;
   } catch (error) {
      // toastMessage(alert.requesterFailed, "error");
      throw error;
   }
}
