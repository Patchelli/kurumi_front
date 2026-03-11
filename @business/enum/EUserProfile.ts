export enum EUserProfile {
   NotRegistered = 0,
   Owner = 1,
   Analyst = 2,
}

export const userProfileOptions = [
   { value: EUserProfile.NotRegistered, label: "Não registrado" },
   { value: EUserProfile.Owner, label: "Proprietário" },
   { value: EUserProfile.Analyst, label: "Analista" },
];