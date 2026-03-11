export enum EDispositionTheProperty {
   PercentageTotal = 1,
   Parcial = 2,
   Money = 3,
}

export const dispositionThePropertyOptions = [
   { value: EDispositionTheProperty.PercentageTotal, label: "Total (100%)" },
   { value: EDispositionTheProperty.Parcial, label: "Parcial (%)" },
   { value: EDispositionTheProperty.Money, label: "Valor ($)" },
];
