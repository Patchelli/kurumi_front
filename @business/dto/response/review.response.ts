import { EProcessStatus } from "@business/enum/EProcessStatus";
import { TStepResponse } from "./step.response";
import { TAscendantParentResponse } from "./ascendantparent.response";
import { TAscendantSecondResponse } from "./ascendantsecond.response";
import { TBequestResponse } from "./bequest.response";
import { TCollateralFourthResponse } from "./collateralfourth.response";
import { TCollateralSecondResponse } from "./collateralsecond.response";
import { TCollateralThirdNephewResponse } from "./collateralthirdnephew.response";
import { TCollateralThirdUncleResponse } from "./collateralthirduncle.response";
import { TDebtsResponse } from "./debts.response";
import { TDescendantResponse } from "./descendant.response";
import { TDescendantSecondResponse } from "./descendantsecond.response";
import { TDescendantThirdResponse } from "./descendantthird.response";
import { TDonationResponse } from "./donation.response";
import { TExpensesResponse } from "./expenses.response";
import { TGoodsResponse } from "./goods.response";
import { TTestamentaryHeirResponse } from "./testamentaryheir.response";
import { TTestamentaryProvisionsResponse } from "./testamentaryprovisions.response";
import { TUnionResponse } from "./union.response";
import { TUnworthyHeirResponse } from "./unworthyheir.response";

export type TReviewResponse = {
   id: number;
   startDate: string;
   finalDate: string;
   status: EProcessStatus;
   note: string;
   stepsResponse: TStepResponse[];
};

export type TReviewResponseWithEntities = {
   id: number;
   startDate: string;
   finalDate: string;
   status: EProcessStatus;
   note: string;

   processId: number;
   steps: TStepResponse[];
   debts: TDebtsResponse[];
   bequests: TBequestResponse[];
   unions: TUnionResponse[];
   descendants: TDescendantResponse[];
   goods: TGoodsResponse[];
   donations: TDonationResponse[];
   descendantSecond: TDescendantSecondResponse[];
   descendantThird: TDescendantThirdResponse[];
   ascendantParent: TAscendantParentResponse[];
   ascendantSecond: TAscendantSecondResponse[];
   collateralSecond: TCollateralSecondResponse[];
   collateralThirdNephew: TCollateralThirdNephewResponse[];
   collateralThirdUncle: TCollateralThirdUncleResponse[];
   collateralFourth: TCollateralFourthResponse[];
   testamentaryProvisions: TTestamentaryProvisionsResponse[];
   unworthyHeirs: TUnworthyHeirResponse[];
   testamentaryHeir: TTestamentaryHeirResponse[];
   expenses: TExpensesResponse[];
};
