export enum EGoodsType {
   RealEstate = 1,
   Vehicle = 2,
   FinancialInvestments = 3,
   BusinessActions = 4,
   Money = 5,
   Others = 6,
}

export const goodsTypeOptions = [
   { label: "Imóvel", value: EGoodsType.RealEstate },
   { label: "Veículo Automotor", value: EGoodsType.Vehicle },
   { label: "Aplicações Financeiras", value: EGoodsType.FinancialInvestments },
   { label: "Cotas ou ações empresariais", value: EGoodsType.BusinessActions },
   { label: "Dinheiro em espécie", value: EGoodsType.Money },
   { label: "Outros", value: EGoodsType.Others },
];
