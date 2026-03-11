export enum ESacType {
   Error = 1,
   Suggestion = 2,
   Doubt = 3,
   Privacy = 4,
   Others = 5,
}

export const sacTypeOptions = [
   { value: ESacType.Error, label: "Reportar um erro" },
   { value: ESacType.Suggestion, label: "Sugestão" },
   { value: ESacType.Doubt, label: "Dúvida" },
   { value: ESacType.Privacy, label: "Privacidade e proteção de dados" },
   { value: ESacType.Others, label: "Outros" },
];
