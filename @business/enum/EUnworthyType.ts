export enum EUnworthyType {
   Disinherited = 1,
   Unworthy = 2,
   Both = 3,
}

export const unworthyTypeOptions = [
   { value: EUnworthyType.Disinherited, label: "Deserdado(a)" },
   { value: EUnworthyType.Unworthy, label: "Indigno(a)" },
   { value: EUnworthyType.Both, label: "Deserdado(a) e Indigno(a)" },
];
