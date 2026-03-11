import { EStates, EStatesHolder } from "@business/enum/EStates";

// Mapeamento das siglas dos estados da API ViaCEP para o enum EStates
const stateMapping: Record<string, EStates> = {
  AC: EStates.Ac,
  AL: EStates.Al,
  AP: EStates.Ap,
  AM: EStates.Am,
  BA: EStates.Ba,
  CE: EStates.Ce,
  DF: EStates.Df,
  ES: EStates.Es,
  GO: EStates.Go,
  MA: EStates.Ma,
  MT: EStates.Mt,
  MS: EStates.Ms,
  MG: EStates.Mg,
  PA: EStates.Pa,
  PB: EStates.Pb,
  PR: EStates.Pr,
  PE: EStates.Pe,
  PI: EStates.Pi,
  RJ: EStates.Rj,
  RN: EStates.Rn,
  RS: EStates.Rs,
  RO: EStates.Ro,
  RR: EStates.Rr,
  SC: EStates.Sc,
  SP: EStates.Sp,
  SE: EStates.Se,
  TO: EStates.To,
};

// Mapeamento das siglas dos estados da API ViaCEP para o enum EStatesHolder
const stateHolderMapping: Record<string, EStatesHolder> = {
  AC: EStatesHolder.Ac,
  AL: EStatesHolder.Al,
  AP: EStatesHolder.Ap,
  AM: EStatesHolder.Am,
  BA: EStatesHolder.Ba,
  CE: EStatesHolder.Ce,
  DF: EStatesHolder.Df,
  ES: EStatesHolder.Es,
  GO: EStatesHolder.Go,
  MA: EStatesHolder.Ma,
  MT: EStatesHolder.Mt,
  MS: EStatesHolder.Ms,
  MG: EStatesHolder.Mg,
  PA: EStatesHolder.Pa,
  PB: EStatesHolder.Pb,
  PR: EStatesHolder.Pr,
  PE: EStatesHolder.Pe,
  PI: EStatesHolder.Pi,
  RJ: EStatesHolder.Rj,
  RN: EStatesHolder.Rn,
  RS: EStatesHolder.Rs,
  RO: EStatesHolder.Ro,
  RR: EStatesHolder.Rr,
  SC: EStatesHolder.Sc,
  SP: EStatesHolder.Sp,
  SE: EStatesHolder.Se,
  TO: EStatesHolder.To,
};

/**
 * Mapeia a sigla do estado retornada pela API ViaCEP para o enum EStates
 */
export const mapCepStateToEnum = (uf: string): EStates => {
  return stateMapping[uf.toUpperCase()] || EStates.Exterior;
};

/**
 * Mapeia a sigla do estado retornada pela API ViaCEP para o enum EStatesHolder
 */
export const mapCepStateToHolderEnum = (uf: string): EStatesHolder => {
  return stateHolderMapping[uf.toUpperCase()] || EStatesHolder.Exterior;
};
