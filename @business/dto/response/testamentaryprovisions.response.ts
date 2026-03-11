import { EDisposesOfAssets } from "@business/enum/EDisposesOfAssets";
import { EDispositionTheProperty } from "@business/enum/EDispositionTheProperty";
import { EGoodsType } from "@business/enum/EGoodsType";
import { EOrdinaryFormTestament } from "@business/enum/EOrdinaryFormTestament";
import { ETypeOfGoodDestination } from "@business/enum/ETypeOfGoodDestination";

export type TTestamentaryProvisionsResponse = {
   id: number;
   ordinaryFormTestament?: EOrdinaryFormTestament;
   disposesOfAssets?: EDisposesOfAssets;
   registryBook?: string;
   testamentaryPercentage?: number;
   valueOfAssetsWill?: number;
   typeOfGoodDestination?: ETypeOfGoodDestination;
   goodDestinationPercentage?: number;
   goodsDescription?: string;
   observation?: string;
   referenceTable?: string;
   assetDisposition?: EDispositionTheProperty;
   dispositionValueMoney?: number;
   dispositionValuePercentage?: number;
   heirName?: string;
   goodsValue?: number;
   goodsType: EGoodsType;
   idHeir?: number;
   idReview: number;
   idGoods?: number;
};
