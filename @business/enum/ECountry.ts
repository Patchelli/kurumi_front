export enum ECountry {
   Brazil = 1,
   Foreign = 2,
   NotDefined = "NÃO INFORMADO",
}

export const countryOptions = [
   { value: ECountry.Brazil, label: "Brasil" },
   { value: ECountry.Foreign, label: "Estrangeiro" },
];
