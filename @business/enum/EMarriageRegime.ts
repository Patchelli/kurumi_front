export enum EMarriageRegime {
  PartialCommunityPropertyRegime = 1,
  FullCommunityPropertyRegime = 2,
  ConventionalSeparationOfAssetsRegime = 3,
  MandatorySeparationOfAssetsRegime = 4,
}

export const marriageRegimeOptions = [
  {
    label: "Comunhão parcial de bens",
    value: EMarriageRegime.PartialCommunityPropertyRegime,
  },
  {
    label: "Comunhão universal de bens",
    value: EMarriageRegime.FullCommunityPropertyRegime,
  },
  {
    label: "Separação convencional de bens",
    value: EMarriageRegime.ConventionalSeparationOfAssetsRegime,
  },
  {
    label: "Separação obrigatória de bens",
    value: EMarriageRegime.MandatorySeparationOfAssetsRegime,
  },
];
