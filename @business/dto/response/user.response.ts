import { ENationality } from "@business/enum/ENationality";
import { EUserStatus } from "@business/enum/EUserStatus";

export type TPersonalDataSimpleResponse = {
   id: number;
   document: string;
   nationality: ENationality;
   phone?: string;
   cellPhone?: string;
   birthDate: string;
};

export type TUserResponse = {
   id: string;
   name: string;
   email: string;
   status: EUserStatus;
   personalData: TPersonalDataSimpleResponse;
};

export type TUserPaginationResponse = {
   items: TUserResponse[];
   currentPage: number;
   totalPages: number;
   pageSize: number;
   totalCount: number;
};
