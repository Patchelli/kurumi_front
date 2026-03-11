import { TCompanyRequest } from "@business/dto/request/company.request";
import {
   TCompanyBalanceResponse,
   TCompanyResponse,
} from "@business/dto/response/company.response";
import { clientRequest } from "@business/service/base/httpHandler.service";

async function register(data: TCompanyRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Company/register_company",
      method: "post",
      sucessAlert: false,
      body: data,
   });
}

async function update(data: TCompanyRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Company/update_company",
      method: "put",
      sucessAlert: true,
      textAlert: "A açao foi realizada com sucesso!",
      body: data,
   });
}

async function updatePlan(data: TCompanyRequest): Promise<boolean> {
   return clientRequest<boolean>({
      url: "Company/update_company_plan",
      method: "put",
      sucessAlert: false,
      body: data,
   });
}

async function checkCompany(integrityKey: string): Promise<boolean> {
   return clientRequest<boolean>({
      url: `Company/check_company?integrityKey=${integrityKey}`,
      method: "get",
      sucessAlert: false,
   });
}

async function findByUser(): Promise<TCompanyResponse | null> {
   return clientRequest<TCompanyResponse | null>({
      url: "Company/find_company_by_user",
      method: "get",
      sucessAlert: false,
   });
}

async function findCompanyBalance(): Promise<TCompanyBalanceResponse | null> {
   return clientRequest<TCompanyBalanceResponse | null>({
      url: `Company/find_company_balance`,
      method: "get",
      sucessAlert: false,
   });
}

export const companyService = {
   register,
   update,
   updatePlan,
   checkCompany,
   findByUser,
   findCompanyBalance,
};
