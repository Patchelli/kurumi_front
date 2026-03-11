export enum EUserStatus {
   Active = 1,
   Inactive = 2,
}

export const userStatusOptions = [
   { value: EUserStatus.Active, label: "Ativo" },
   { value: EUserStatus.Inactive, label: "Inativo" },
];