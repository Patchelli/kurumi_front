const enum ELoginType {
  EXTERNAL = "External",
  INTERNAL = "Internal",
  THIRDPARTY = "ThirdParty",
}

export const loginTypeOptions = [
  {
    value: ELoginType.EXTERNAL,
    label: "Externo",
  },
  {
    value: ELoginType.INTERNAL,
    label: "Interno",
  },
  {
    value: ELoginType.THIRDPARTY,
    label: "Terceiro",
  },
];
