import { TGoodsResponse } from "@business/dto/response/goods.response";
import { TTestamentaryProvisionsResponse } from "@business/dto/response/testamentaryprovisions.response";
import { EDisposesOfAssets } from "@business/enum/EDisposesOfAssets";
import { EDispositionTheProperty } from "@business/enum/EDispositionTheProperty";
import { goodsTypeOptions } from "@business/enum/EGoodsType";
import { EMask } from "@business/enum/EMask";
import { formateByMask } from "@src/extensions/formateValue";

const disposesOfAssetsDescriptionTable: Record<EDisposesOfAssets, string> = {
   [EDisposesOfAssets.Money]: "Valores fixos (R$)",
   [EDisposesOfAssets.SpecifyingTheGood]: "Bem espec\u00EDfico",
   [EDisposesOfAssets.PercentageAvailable]:
      "Percentuais em rela\u00E7\u00E3o ao patrim\u00F4nio dispon\u00EDvel (%)",
   [EDisposesOfAssets.Percentage]:
      "Percentuais em rela\u00E7\u00E3o ao patrim\u00F4nio total (%)",
   [EDisposesOfAssets.PalceHolder]: "N\u00E3o informado",
};

export const getDisposesOfAssetsDescription = (
   disposesOfAssets: TTestamentaryProvisionsResponse,
   goodsProps: TGoodsResponse[]
) => {
   const good = goodsProps.find((item) => item.id === disposesOfAssets.idGoods);
   const goodTypeDescription = goodsTypeOptions.find(
      (item) => item.value === good?.goodsType
   )?.label;
   const disposesOfAssetsDescription =
      disposesOfAssetsDescriptionTable[
         disposesOfAssets.disposesOfAssets ?? EDisposesOfAssets.Money
      ];
   return disposesOfAssets.disposesOfAssets ===
      EDisposesOfAssets.SpecifyingTheGood
      ? goodTypeDescription
      : disposesOfAssetsDescription;
};

export const getTestamentaryGoodValue = (
   disposesOfAssets: TTestamentaryProvisionsResponse
) => {
   return disposesOfAssets.goodsValue
      ? `R$ ${formateByMask(disposesOfAssets.goodsValue?.toString() ?? "", EMask.MONEY)}`
      : "N\u00E3o informado";
};

export const getTestamentaryValue = (
   disposesOfAssets: TTestamentaryProvisionsResponse
) => {
   switch (disposesOfAssets.disposesOfAssets) {
      case EDisposesOfAssets.Money:
         return `R$ ${formateByMask(disposesOfAssets.valueOfAssetsWill?.toString() ?? "", EMask.MONEY)}`;
      case EDisposesOfAssets.Percentage:
         return `${formateByMask(disposesOfAssets.testamentaryPercentage?.toString() ?? "", EMask.PERCENTAGE)}`;
      case EDisposesOfAssets.PercentageAvailable:
         return `${formateByMask(disposesOfAssets.testamentaryPercentage?.toString() ?? "", EMask.PERCENTAGE)}`;
      case EDisposesOfAssets.SpecifyingTheGood:
         if (
            disposesOfAssets.assetDisposition ===
            EDispositionTheProperty.PercentageTotal
         ) {
            return `100%`;
         }
         if (
            disposesOfAssets.assetDisposition ===
            EDispositionTheProperty.Parcial
         ) {
            return `${formateByMask(disposesOfAssets.testamentaryPercentage?.toString() ?? "", EMask.PERCENTAGE)}`;
         }
         return `R$ ${formateByMask(disposesOfAssets.valueOfAssetsWill?.toString() ?? "", EMask.MONEY)}`;
      default:
         return "N\u00E3o informado";
   }
};
