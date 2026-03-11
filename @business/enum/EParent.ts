export enum EParent {
   Mother = 1,
   Father = 2,
   GrandParent = 3,
   GreatGrandParent = 4,
   GreatGreatGrandParent = 5,
   Cousins = 6,
   GreatNephews = 7,
   GreatUncles = 8,
   Others = 9,
}

export const EParentOptions = [
   { value: EParent.Mother, label: "Mãe" },
   { value: EParent.Father, label: "Pai" },
   { value: EParent.GrandParent, label: "Avô(a)" },
   { value: EParent.GreatGrandParent, label: "Bisavô(a)" },
   { value: EParent.GreatGreatGrandParent, label: "Trisavô(a)" },
   { value: EParent.Cousins, label: "Primos" },
   { value: EParent.GreatNephews, label: "Sobrinhos-Netos" },
   { value: EParent.GreatUncles, label: "Tios-Avós" },
   { value: EParent.Others, label: "Outros" },
];
