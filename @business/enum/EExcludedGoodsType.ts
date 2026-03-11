export enum EExcludedGoodsType {
  Incommunicability = 1,
  Fideicomisso = 2,
  DividesBeforeMarriage = 3,
  PersonalUseGoods = 4,
  EarnigsFromWorkPersonal = 5,
}

export const excludedGoodsTypeOptions = [
   { label: "Incomunicabilidade", value: EExcludedGoodsType.Incommunicability },
   { label: "Fidício", value: EExcludedGoodsType.Fideicomisso },
   { label: "Divisão antes do casamento", value: EExcludedGoodsType.DividesBeforeMarriage },
   { label: "Bens pessoais", value: EExcludedGoodsType.PersonalUseGoods },
   { label: "Ganhos do trabalho pessoal", value: EExcludedGoodsType.EarnigsFromWorkPersonal },
];