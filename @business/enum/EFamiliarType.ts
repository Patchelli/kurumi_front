export enum EFamiliarType {
  Paternal = 1,
  Maternal = 2,
  Bilateral = 3,
  Unilateral = 4,
}

export const familiarTypeOptions = [
  { value: EFamiliarType.Paternal, label: "Paterno" },
  { value: EFamiliarType.Maternal, label: "Materno" },
  { value: EFamiliarType.Bilateral, label: "Bilateral" },
  { value: EFamiliarType.Unilateral, label: "Unilateral" },
];
