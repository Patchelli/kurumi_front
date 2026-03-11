import { EGoodsType } from "@business/enum/EGoodsType";
import { EReceivingType } from "@business/enum/EReceivingType";
import { EExcludedGoodsType } from "@business/enum/EExcludedGoodsType";
import { EAcquisitionType } from "@business/enum/EAcquisitionType";
import { EGravameType } from "@business/enum/EGravameType";
import { TDebtsResponse } from "./debts.response";

export type TGoodsResponse = {
  id: number;
  goodsType: EGoodsType;
  receivingType?: EReceivingType;
  hasExcludedGoods?: boolean;
  excludedGoodsType?: EExcludedGoodsType;
  aquisitionData?: string;
  acquisitionType?: EAcquisitionType;
  hasDebts?: boolean;
  goodsValue?: number;
  inventoryValue?: number;
  gravameType?: EGravameType;
  goodsRestriction?: string;
  goodsDescription?: string;
  commonEffort?: boolean;
  vehicle?: {
    renavam?: string;
    plateNumber?: string;
    manufacturer?: string;
    model?: string;
    year?: number;
    vehicleState?: string;
    fipeTable?: string;
    vUFregister?: string;
  };
  property?: {
    hasPropertyTitle?: boolean;
    registrationNumber?: string;
    totalArea?: string;
    registeredArea?: string;
    street?: string;
    number?: string;
    complement?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    registerState?: string;
    country?: string;
    ufRegister?: string;
  };
  shares?: {
    legalEntityName?: string;
    legalEntityDocument?: string;
    sharesAmount?: string;
    sUFregister?: string;
    companyName?: string;
    immobileState?: string;
  };
  debts?: TDebtsResponse[];
};
