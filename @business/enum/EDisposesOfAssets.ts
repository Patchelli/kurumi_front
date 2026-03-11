export enum EDisposesOfAssets {
   Money = 1,
   SpecifyingTheGood = 2,
   PercentageAvailable = 3,
   Percentage = 4,
   PalceHolder = 5,
}

export const disposesOfAssetsOptions = [
   { value: EDisposesOfAssets.Money, label: "Valores fixos (R$)" },
   { value: EDisposesOfAssets.SpecifyingTheGood, label: "Bem específico" },
   {
      value: EDisposesOfAssets.PercentageAvailable,
      label: "Percentuais em relação ao patrimônio disponivel (%)",
   },
   {
      value: EDisposesOfAssets.Percentage,
      label: "Percentuais em relação ao patrimônio total (%)",
   },
];
