export enum EGravameType {
   None = 0,
   Incommunicability = 1,
   Unseizability = 2,
   Inalienability = 3,
}

export const gravameTypeOptions = [
   { label: "Não há gravame", value: EGravameType.None },
   { label: "Incomunicabilidade", value: EGravameType.Incommunicability },
   { label: "Impenhorabilidade", value: EGravameType.Unseizability },
   { label: "Inalienabilidade", value: EGravameType.Inalienability },
];
