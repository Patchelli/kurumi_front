export enum EFieldType {
  FREE_TEXT = "FreeText",
  NUMERIC_VALUE = "NumericValue",
  MULTIPLE_CHOICE = "MultipleChoice",
  SINGLE_CHOICE = "SingleChoice",
  UPLOAD = "Upload",
  LINK = "Link",
}

export const fieldTypeOptions = [
  {
    value: EFieldType.FREE_TEXT,
    label: "Texto livre",
  },
  {
    value: EFieldType.NUMERIC_VALUE,
    label: "Valor numérico",
  },
  {
    value: EFieldType.MULTIPLE_CHOICE,
    label: "Multipla escolha",
  },
  {
    value: EFieldType.SINGLE_CHOICE,
    label: "Escolha única",
  },
];
