import { EAliveStatus } from "@business/enum/EAliveStatus";
import { EFamiliarType } from "@business/enum/EFamiliarType";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { TCollateralThirdNephewResponse } from "./collateralthirdnephew.response";

export type TCollateralSecondResponse = {
   id: number;
   name?: string;
   collateralStatus: EAliveStatus;
   familiarType?: EFamiliarType;
   maritalStatus?: EMaritalStatus;
   stableUnion?: boolean;
   notes?: string;
   idReview: number;
   collateralThirdNephews?: TCollateralThirdNephewResponse[];
};
