import { TCollateralSecondResponse } from "./collateralsecond.response";

export type TCollateralThirdNephewResponse = {
   id: number;
   name?: string;
   alive?: boolean;
   notes?: string;
   idCollateralSecond: number;
   collateralSecond?: TCollateralSecondResponse;
};
