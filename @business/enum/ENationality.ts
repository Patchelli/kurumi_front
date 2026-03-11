export enum ENationality {
   Brazilian = 1,
   Foreign = 2,
}

export const nationalityOptions = [
   { value: ENationality.Brazilian, label: "Brasileiro(a)" },
   { value: ENationality.Foreign, label: "Estrangeiro(a)" },
];
