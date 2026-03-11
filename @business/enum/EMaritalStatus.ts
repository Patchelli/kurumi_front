export enum EMaritalStatus {
   Single = 1,
   Maried = 2,
   Divorced = 3,
   InFactDivorced = 4,
   Widow = 5,
   LegallyDivorced = 6,
   StableUnion = 7,
}

export const maritalStatusOptions = [
   { value: EMaritalStatus.Single, label: "Solteiro(a)" },
   { value: EMaritalStatus.Maried, label: "Casado(a)" },
   {
      value: EMaritalStatus.InFactDivorced,
      label: "Casado(a), Separado(a) de Fato",
   },
   { value: EMaritalStatus.Divorced, label: "Divorciado(a)" },
   {
      value: EMaritalStatus.LegallyDivorced,
      label: "Separado(a) judicialmente",
   },
   { value: EMaritalStatus.StableUnion, label: "União Estável" },
   { value: EMaritalStatus.Widow, label: "Viúvo(a)" },
];
