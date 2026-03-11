export enum EReceivingType {
   Certain = 1,
   Uncertain = 2,
}

export const receivingTypeOptions = [
   { label: "Certo", value: EReceivingType.Certain },
   { label: "Incerto", value: EReceivingType.Uncertain },
];
