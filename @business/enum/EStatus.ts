export const EStatus = {
   STATUS_TRUE: true,
   STATUS_FALSE: false,
} as const;

export const statusOptions = [
   {
      value: EStatus.STATUS_TRUE,
      label: "Ativo",
   },
   {
      value: EStatus.STATUS_FALSE,
      label: "Inativo",
   },
];
