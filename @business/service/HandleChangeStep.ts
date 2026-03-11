import { EUnionStepReference } from "@business/enum/EUnionStepReference";
import { holderService } from "./Holder.service";
import { unionService } from "./Union.service";
import { EMaritalStatus } from "@business/enum/EMaritalStatus";
import { stepService } from "./Step.service";
import { EStep } from "@business/enum/EStep";
import { TStepResponse } from "@business/dto/response/step.response";

export type TDirectionNavigationTo = "next" | "previous";

export const handleChangeStepService = ({
   step,
   goingTo,
   idReview,
   idProcess,
}: {
   step: number;
   goingTo: TDirectionNavigationTo;
   idReview: number;
   idProcess: number;
}) => {
   if (goingTo === "next") return handleGoingToNext(step, idReview, idProcess);
   return handleGoingToPrevious(step, idReview, idProcess);
};

const handleGoingToPrevious = async (
   step: number,
   idReview: number,
   idProcess: number
) => {
   switch (step) {
      case 1:
         return 1;
      case 2:
         return 1;
      case 3:
         return 2;
      case 4:
         return 3;
      case 5:
         return await step5PreviousRedirection(idReview);
      case 6:
         return 5;
      case 7:
         return 6;
      case 8:
         return 7;
      case 9:
         return await step9PreviousRedirection(idReview);
      case 10:
         return 9;
      case 11:
         return 10;
      case 12:
         return 11;
      case 13:
         return 11;
      case 14:
         return 13;
      case 15:
         return await step15PreviousRedirection(idReview);
      case 16:
         return await step16PreviousRedirection(idReview, idProcess);
      case 17:
         return 16;
      case 18:
         return 17;
      case 19:
         return 18;
      case 20:
         return await step20PreviousRedirection(idReview);
      case 21:
         return await step21PreviousRedirection(idReview, idProcess);
   }
};

const handleGoingToNext = async (
   step: number,
   idReview: number,
   idProcess: number
) => {
   switch (step) {
      case 1:
         return 2;
      case 2:
         return 3;
      case 3:
         return await step3NextRedirection(idReview);
      case 4:
         return 5;
      case 5:
         return 6;
      case 6:
         return await step6NextRedirection(idReview, idProcess);
      case 7:
         return await step7NextRedirection(idReview, idProcess);
      case 8:
         return await step8NextRedirection(idReview, idProcess);
      case 9:
         return await step9NextRedirection(idReview, idProcess);
      case 10:
         return await step10NextRedirection(idReview, idProcess);
      case 11:
         return await step11NextRedirection(idReview, idProcess);
      case 12:
         return await step12NextRedirection(idReview, idProcess);
      case 13:
         return await step13NextRedirection(idReview, idProcess);
      case 14:
         return await step14NextRedirection(idReview, idProcess);
      case 15:
         return await step15NextRedirection(idReview);
      case 16:
         return 17;
      case 17:
         return 18;
      case 18:
         return await step18NextRedirection(idReview, idProcess);
      case 19:
         return await step19NextRedirection(idReview, idProcess);
      case 20:
         return await step20NextRedirection(idReview, idProcess);
      case 21:
         return 22;
   }
};

// ========== FUNÇÕES DE REDIRECIONAMENTO PARA NEXT ==========

const step3NextRedirection = async (idReview: number) => {
   // #region - Se é Casado
   const unions = await unionService.findByReview(idReview);
   const isMaried = unions.some(
      (item) => item.maritalStatus === EMaritalStatus.Maried
   );
   if (isMaried) return 5;
   // #endregion

   // Qualquer outra opção exibe o Passo 4
   return 4;
};

const step6NextRedirection = async (idReview: number, idProcess: number) => {
   const {
      hasDescendantsSons,
      hasDescendantPreDead,
      hasDescendantPostDead,
      hasDescendantLive,
   } = await getAllDescendatsExtraData(idReview);

   // #region - Se não tem filhos, ele vai pro passo 9
   if (!hasDescendantsSons) return 9;
   // #endregion

   // #region - Se tem um pré-morto, exibe o Passo 7
   if (hasDescendantPreDead) return 7;
   // #endregion

   // #region - Se não tem pré-morto, mas tem vivo ou pós, e tem testamento, ele vai pro passo 15
   const { hasTestament } = await holderService.findByProcess(idProcess);
   if (hasTestament) return 15;
   // #endregion

   // #region - Se não tem pré-morto, tem vivo ou pós, e não tem testamento, ele vai pro passo 16
   return 16;
};

const step7NextRedirection = async (idReview: number, idProcess: number) => {
   const { hasLiveGrandson, hasPreDeadGrandson, hasPostDeadGrandson } =
      await getAllDescendatsExtraData(idReview);

   // #region - Se tem um pré-morto, ele vai pro passo 8
   if (hasPreDeadGrandson) return 8;
   // #endregion

   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step8NextRedirection = async (idReview: number, idProcess: number) => {
   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step9NextRedirection = async (idReview: number, idProcess: number) => {
   const { hasAscendantParentLive, hasAscendantParentPostDead } =
      await getAllAscendantsExtraData(idReview);

   // #region - Se não tem o pai ou mãe vivo cadastrado, exibe o Passo 10.
   if (!hasAscendantParentLive && !hasAscendantParentPostDead) return 10;
   // #endregion

   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step10NextRedirection = async (idReview: number, idProcess: number) => {
   const { hasAscendantSecond } = await getAllAscendantsExtraData(idReview);
   const unions = await unionService.findByReview(idReview);
   const isNotMaried = unions.some(
      (item) => item.maritalStatus !== EMaritalStatus.Maried
   );
   const hasStableUnion = unions.some((item) => item.hasStableUnion);

   // #region - Se não tem vivo descendente ou pais ou avós cadastrado e não é casado ou união estável, exibe o Passo 11.
   if (!hasAscendantSecond && isNotMaried && !hasStableUnion) return 11;
   // #endregion

   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step11NextRedirection = async (idReview: number, idProcess: number) => {
   const {
      hasCollateralSecond,
      hasCollateralSecondPreDead,
      hasCollateralSecondLive,
      hasCollateralSecondPostDead,
   } = await getAllCollateralsExtraData(idReview);

   // #region - Se o Titular não tem irmãos, ele vai para o Passo 13
   if (!hasCollateralSecond) return 13;
   // #endregion

   // #region - Se o Titular tem irmão pré-morto, exibe o Passo 12
   if (hasCollateralSecondPreDead) return 12;
   // #endregion

   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step12NextRedirection = async (idReview: number, idProcess: number) => {
   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step13NextRedirection = async (idReview: number, idProcess: number) => {
   // #region - Se o Titular não tem tios cadastrados, ele vai para o Passo 14
   const { hasCollateralThirdUncle } =
      await getAllCollateralsExtraData(idReview);
   if (!hasCollateralThirdUncle) return 14;
   // #endregion

   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step14NextRedirection = async (idReview: number, idProcess: number) => {
   return await goingToStep15Or16Or17(idReview, idProcess);
};

const step15NextRedirection = async (idReview: number) => {
   // #region - Se tem união estável, contrato ou descendentes, ele vai para o Passo 16
   if (await haveUnionStableOrContractOrDescendants(idReview)) return 16;
   // #endregion

   // #region - Se não tem união estável, contrato ou descendentes, ele vai para o Passo 17
   return 17;
};

const step18NextRedirection = async (idReview: number, idProcess: number) => {
   // #region - Se tem descendente, ele vai para o Passo 19
   const descendants = await getAllDescendatsExtraData(idReview);
   const hasAnyDescendants = Object.values(descendants).some(
      (item) => item === true
   );
   if (hasAnyDescendants) return 19;
   // #endregion

   // #region - Se tem testamento, ele vai para o Passo 20
   const { hasTestament, isAlive } =
      await holderService.findByProcess(idProcess);
   const isSucessory = !isAlive;
   if (hasTestament) return 20;
   // #endregion

   // #region - Se não tem testamento e é sucessório, ele vai para o Passo 21
   if (isSucessory) return 21;
   // #endregion

   // #region - Se não tem testamento e não é sucessório, ele vai para o Passo 22
   return 22;
};

const step19NextRedirection = async (idReview: number, idProcess: number) => {
   const { hasTestament, isAlive } =
      await holderService.findByProcess(idProcess);
   const isSucessory = !isAlive;

   // #region - Se tem testamento, ele vai para o Passo 20
   if (hasTestament) return 20;
   // #endregion

   // #region - Se não tem testamento e é sucessório, ele vai para o Passo 21
   if (isSucessory) return 21;
   // #endregion

   // #region - Se não tem testamento e não é sucessório, ele vai para o Passo 22
   return 22;
};

const step20NextRedirection = async (idReview: number, idProcess: number) => {
   // #region - Se é sucessório, ele vai para o Passo 21
   const { isAlive } = await holderService.findByProcess(idProcess);
   const isSucessory = !isAlive;
   if (isSucessory) return 21;
   // #endregion

   // #region - Se não é sucessório, ele vai para o Passo 22
   return 22;
};

// ========== FUNÇÕES DE REDIRECIONAMENTO PARA PREVIOUS ==========

const step5PreviousRedirection = async (idReview: number) => {
   // #region - Se é casado
   const unions = await unionService.findByReview(idReview);
   const onlyUnionStep3 = unions.find(
      (item) => item.unionStepReference === EUnionStepReference.Step3
   );
   const isMaried = onlyUnionStep3?.maritalStatus === EMaritalStatus.Maried;
   if (isMaried) return 3;
   // #endregion

   return 4;
};

const step9PreviousRedirection = async (idReview: number) => {
   // #region - Se não tem filho (step6)
   const steps = await stepService.findAllByReview(idReview);
   const descendant = steps?.find(
      (item) => item.stepStage === EStep.Descendant
   );
   const hasDescendantsSons = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasDescendantsSons",
      true
   );
   if (!hasDescendantsSons) {
      return 6;
   }
   // #endregion

   // #region - Se tem filho pré-morto (step7)
   const descendantSecond = steps?.find(
      (item) => item.stepStage === EStep.DescendantSecond
   );
   const hasDescendantsSecondPreDead = await checkJsonPropertyValue(
      descendantSecond?.extraData ?? "",
      "HasPreDeadGrandson",
      true
   );
   if (!hasDescendantsSecondPreDead) {
      return 7;
   }
   // #endregion

   return 8;
};

const step15PreviousRedirection = async (idReview: number) => {
   // #region - Se não tem filho pré-morto, mas tem filho vivo ou pós-morto, volta para o Step 6
   const steps = await stepService.findAllByReview(idReview);
   const descendant = steps?.find(
      (item) => item.stepStage === EStep.Descendant
   );
   const hasStep6PreDeadSon = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasPreDeadSon",
      true
   );
   const hasStep6LiveSon = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasLiveSon",
      true
   );
   const hasStep6PostDeadSon = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasPostDeadSon",
      true
   );
   if (!hasStep6PreDeadSon && (hasStep6LiveSon || hasStep6PostDeadSon)) {
      return 6;
   }
   // #endregion

   // #region - Se não tem neto (step7) pré-morto, mas tem vivo ou pós
   const step7data = steps.find(
      (item) => item.stepStage === EStep.DescendantSecond
   );
   const hasStep7PreDeadSon = await checkJsonPropertyValue(
      step7data?.extraData ?? "",
      "HasPreDeadGrandson",
      true
   );
   const hasStep7LiveSon = await checkJsonPropertyValue(
      step7data?.extraData ?? "",
      "HasLiveGrandson",
      true
   );
   const hasStep7PostDeadSon = await checkJsonPropertyValue(
      step7data?.extraData ?? "",
      "HasPostDeadGrandson",
      true
   );
   if (!hasStep7PreDeadSon && (hasStep7LiveSon || hasStep7PostDeadSon)) {
      return 7;
   }
   // #endregion

   // #region - Se tem neto (step7) pré-morto
   if (hasStep7PreDeadSon) return 8;
   // #endregion

   // #region - Se tem pais (step9) vivos ou pós-mortos
   const step9 = steps.find((item) => item.stepStage === EStep.AscendantParent);
   const hasAscendantParentLive = await checkJsonPropertyValue(
      step9?.extraData ?? "",
      "HasAscendantParentLive",
      true
   );
   const hasAscendantParentPostDead = await checkJsonPropertyValue(
      step9?.extraData ?? "",
      "HasAscendantParentPostDead",
      true
   );
   if (hasAscendantParentLive || hasAscendantParentPostDead) return 9;
   // #endregion

   // #region - Se tem avós (step10)
   const step10 = steps.find(
      (item) => item.stepStage === EStep.AscendantSecond
   );
   const hasAscendantSecond = await checkJsonPropertyValue(
      step10?.extraData ?? "",
      "HasAscendantSecond",
      true
   );

   if (hasAscendantSecond) return 10;
   // #endregion

   // #region - Se tem irmãos (step11) pré-mortos vai para o step 12
   const step11 = steps.find(
      (item) => item.stepStage === EStep.CollateralSecond
   );
   const hasCollateralSecondPreDead = await checkJsonPropertyValue(
      step11?.extraData ?? "",
      "HasCollateralSecondPreDead",
      true
   );
   if (hasCollateralSecondPreDead) return 12;
   // #endregion

   // #region - Se tem irmãos (step11) vivos ou pós-mortos vai para o step 11
   const hasCollateralSecondLive = await checkJsonPropertyValue(
      step11?.extraData ?? "",
      "HasCollateralSecondLive",
      true
   );
   const hasCollateralSecondPostDead = await checkJsonPropertyValue(
      step11?.extraData ?? "",
      "HasCollateralSecondPostDead",
      true
   );
   if (hasCollateralSecondLive || hasCollateralSecondPostDead) {
      return 11;
   }
   // #endregion

   // #region - Se tem tios (step13)
   const step13 = steps.find(
      (item) => item.stepStage === EStep.CollateralThirdUncle
   );
   const hasCollateralThirdUncle = await checkJsonPropertyValue(
      step13?.extraData ?? "",
      "hasCollateralThirdUncle",
      true
   );
   if (hasCollateralThirdUncle) return 13;
   // #endregion

   return 14;
};

const step16PreviousRedirection = async (
   idReview: number,
   idProcess: number
) => {
   // #region - Se tem testamento
   const step2 = await holderService.findByProcess(idProcess);
   const hasTestament = step2.hasTestament;
   if (hasTestament) return 15;
   // #endregion

   // #region - Se não tem filho pré-morto, mas tem filho vivo ou pós-morto, volta para o Step 6
   const steps = await stepService.findAllByReview(idReview);
   const descendant = steps?.find(
      (item) => item.stepStage === EStep.Descendant
   );
   const hasStep6PreDeadSon = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasPreDeadSon",
      true
   );
   const hasStep6LiveSon = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasLiveSon",
      true
   );
   const hasStep6PostDeadSon = await checkJsonPropertyValue(
      descendant?.extraData ?? "",
      "HasPostDeadSon",
      true
   );
   if (!hasStep6PreDeadSon && (hasStep6LiveSon || hasStep6PostDeadSon)) {
      return 6;
   }
   // #endregion

   // #region - Se não tem neto (step7) pré-morto, mas tem vivo ou pós
   const step7data = steps.find(
      (item) => item.stepStage === EStep.DescendantSecond
   );
   const hasStep7PreDeadSon = await checkJsonPropertyValue(
      step7data?.extraData ?? "",
      "HasPreDeadGrandson",
      true
   );
   const hasStep7LiveSon = await checkJsonPropertyValue(
      step7data?.extraData ?? "",
      "HasLiveGrandson",
      true
   );
   const hasStep7PostDeadSon = await checkJsonPropertyValue(
      step7data?.extraData ?? "",
      "HasPostDeadGrandson",
      true
   );
   if (!hasStep7PreDeadSon && (hasStep7LiveSon || hasStep7PostDeadSon)) {
      return 7;
   }
   // #endregion

   // #region - Se tem neto (step7) pré-morto
   if (hasStep7PreDeadSon) return 8;
   // #endregion

   // #region - Se tem pais (step9) vivos ou pós-mortos
   const step9 = steps.find((item) => item.stepStage === EStep.AscendantParent);
   const hasAscendantParentLive = await checkJsonPropertyValue(
      step9?.extraData ?? "",
      "HasAscendantParentLive",
      true
   );
   const hasAscendantParentPostDead = await checkJsonPropertyValue(
      step9?.extraData ?? "",
      "HasAscendantParentPostDead",
      true
   );
   if (hasAscendantParentLive || hasAscendantParentPostDead) return 9;
   // #endregion

   // #region - Se tem avós (step10)
   const step10 = steps.find(
      (item) => item.stepStage === EStep.AscendantSecond
   );
   const hasAscendantSecond = await checkJsonPropertyValue(
      step10?.extraData ?? "",
      "HasAscendantSecond",
      true
   );

   if (hasAscendantSecond) return 10;
   // #endregion

   // #region - Se tem irmãos (step11) pré-mortos vai para o step 12
   const step11 = steps.find(
      (item) => item.stepStage === EStep.CollateralSecond
   );
   const hasCollateralSecondPreDead = await checkJsonPropertyValue(
      step11?.extraData ?? "",
      "HasCollateralSecondPreDead",
      true
   );
   if (hasCollateralSecondPreDead) return 12;
   // #endregion

   // #region - Se tem irmãos (step11) vivos ou pós-mortos vai para o step 11
   const hasCollateralSecondLive = await checkJsonPropertyValue(
      step11?.extraData ?? "",
      "HasCollateralSecondLive",
      true
   );
   const hasCollateralSecondPostDead = await checkJsonPropertyValue(
      step11?.extraData ?? "",
      "HasCollateralSecondPostDead",
      true
   );
   if (hasCollateralSecondLive || hasCollateralSecondPostDead) {
      return 11;
   }
   // #endregion

   // #region - Se tem tios (step13)
   const step13 = steps.find(
      (item) => item.stepStage === EStep.CollateralThirdUncle
   );
   const hasCollateralThirdUncle = await checkJsonPropertyValue(
      step13?.extraData ?? "",
      "hasCollateralThirdUncle",
      true
   );
   if (hasCollateralThirdUncle) return 13;
   // #endregion

   return 14;
};

const step20PreviousRedirection = async (idReview: number) => {
   // #region - Se não tem descendentes
   const steps = await stepService.findAllByReview(idReview);
   const {
      hasDescendantsSons,
      hasLiveGrandson,
      hasPreDeadGrandson,
      hasLiveGreatGrandson,
      hasPreDeadGreatGrandson,
   } = await getAllDescendatsExtraData(idReview, steps);

   if (
      !hasDescendantsSons &&
      !hasLiveGrandson &&
      !hasPreDeadGrandson &&
      !hasLiveGreatGrandson &&
      !hasPreDeadGreatGrandson
   ) {
      return 18;
   }
   // #endregion

   return 19;
};

const step21PreviousRedirection = async (
   idReview: number,
   idProcess: number
) => {
   // #region - Se tem testamento
   const step2 = await holderService.findByProcess(idProcess);
   const hasTestament = step2.hasTestament;
   if (hasTestament) return 20;
   // #endregion

   // #region - Se não tem descendentes
   const steps = await stepService.findAllByReview(idReview);
   const {
      hasDescendantsSons,
      hasLiveGrandson,
      hasPreDeadGrandson,
      hasLiveGreatGrandson,
      hasPreDeadGreatGrandson,
   } = await getAllDescendatsExtraData(idReview, steps);

   if (
      !hasDescendantsSons &&
      !hasLiveGrandson &&
      !hasPreDeadGrandson &&
      !hasLiveGreatGrandson &&
      !hasPreDeadGreatGrandson
   ) {
      return 18;
   }
   // #endregion

   return 18;
};

// ========== FUNÇÕES AUXILIARES ==========

const checkJsonPropertyValue = async (
   json: string,
   property: string,
   value: boolean
) => {
   if (!json) return false;
   const jsonObject = JSON.parse(json);
   return jsonObject[property] && jsonObject[property] === value;
};

const getAllDescendatsExtraData = async (
   idReview: number,
   steps?: TStepResponse[]
) => {
   const stepList = steps ? steps : await stepService.findAllByReview(idReview);
   const descendants = stepList?.find(
      (item) => item.stepStage === EStep.Descendant
   );
   const descendantSecond = stepList?.find(
      (item) => item.stepStage === EStep.DescendantSecond
   );
   const descendantThird = stepList?.find(
      (item) => item.stepStage === EStep.DescendantThird
   );
   const hasDescendantsSons = await checkJsonPropertyValue(
      descendants?.extraData ?? "",
      "HasDescendantsSons",
      true
   );
   const hasDescendantLive = await checkJsonPropertyValue(
      descendants?.extraData ?? "",
      "HasLiveSon",
      true
   );
   const hasDescendantPostDead = await checkJsonPropertyValue(
      descendants?.extraData ?? "",
      "HasPostDeadSon",
      true
   );
   const hasDescendantPreDead = await checkJsonPropertyValue(
      descendants?.extraData ?? "",
      "HasPreDeadSon",
      true
   );

   const hasLiveGrandson = await checkJsonPropertyValue(
      descendantSecond?.extraData ?? "",
      "HasLiveGrandson",
      true
   );
   const hasPreDeadGrandson = await checkJsonPropertyValue(
      descendantSecond?.extraData ?? "",
      "HasPreDeadGrandson",
      true
   );
   const hasPostDeadGrandson = await checkJsonPropertyValue(
      descendantSecond?.extraData ?? "",
      "HasPostDeadGrandson",
      true
   );

   const hasPostDeadGreatGrandson = await checkJsonPropertyValue(
      descendantThird?.extraData ?? "",
      "HasPostDeadGreatGrandson",
      true
   );
   const hasPreDeadGreatGrandson = await checkJsonPropertyValue(
      descendantThird?.extraData ?? "",
      "HasPreDeadGreatGrandson",
      true
   );
   const hasLiveGreatGrandson = await checkJsonPropertyValue(
      descendantThird?.extraData ?? "",
      "HasLiveGreatGrandson",
      true
   );

   return {
      hasDescendantsSons,
      hasDescendantLive,
      hasDescendantPostDead,
      hasDescendantPreDead,
      hasLiveGrandson,
      hasPreDeadGrandson,
      hasPostDeadGrandson,
      hasLiveGreatGrandson,
      hasPreDeadGreatGrandson,
      hasPostDeadGreatGrandson,
   };
};

const getAllAscendantsExtraData = async (
   idReview: number,
   steps?: TStepResponse[]
) => {
   const stepList = steps ? steps : await stepService.findAllByReview(idReview);
   const ascendants = stepList?.find(
      (item) => item.stepStage === EStep.AscendantParent
   );
   const ascendantSecond = stepList?.find(
      (item) => item.stepStage === EStep.AscendantSecond
   );

   const hasAscendantParentLive = await checkJsonPropertyValue(
      ascendants?.extraData ?? "",
      "HasAscendantParentLive",
      true
   );
   const hasAscendantParentPostDead = await checkJsonPropertyValue(
      ascendants?.extraData ?? "",
      "HasAscendantParentPostDead",
      true
   );

   const hasAscendantSecond = await checkJsonPropertyValue(
      ascendantSecond?.extraData ?? "",
      "HasAscendantSecond",
      true
   );

   return {
      hasAscendantParentLive,
      hasAscendantParentPostDead,
      hasAscendantSecond,
   };
};

const getAllCollateralsExtraData = async (
   idReview: number,
   steps?: TStepResponse[]
) => {
   const stepList = steps ? steps : await stepService.findAllByReview(idReview);
   const collaterals = stepList?.find(
      (item) => item.stepStage === EStep.CollateralSecond
   );
   const collateralThirdNephew = stepList?.find(
      (item) => item.stepStage === EStep.CollateralThirdNephew
   );
   const collateralThirdUncle = stepList?.find(
      (item) => item.stepStage === EStep.CollateralThirdUncle
   );
   const collateralFourth = stepList?.find(
      (item) => item.stepStage === EStep.CollateralFourth
   );

   const hasCollateralSecond = await checkJsonPropertyValue(
      collaterals?.extraData ?? "",
      "HasCollateralSecond",
      true
   );
   const hasCollateralSecondPreDead = await checkJsonPropertyValue(
      collaterals?.extraData ?? "",
      "HasCollateralSecondPreDead",
      true
   );
   const hasCollateralSecondLive = await checkJsonPropertyValue(
      collaterals?.extraData ?? "",
      "HasCollateralSecondLive",
      true
   );
   const hasCollateralSecondPostDead = await checkJsonPropertyValue(
      collaterals?.extraData ?? "",
      "HasCollateralSecondPostDead",
      true
   );

   const hasCollateralThirdNephew = await checkJsonPropertyValue(
      collateralThirdNephew?.extraData ?? "",
      "HasCollateralThirdNephew",
      true
   );
   const hasCollateralThirdUncle = await checkJsonPropertyValue(
      collateralThirdUncle?.extraData ?? "",
      "HasCollateralThirdUncle",
      true
   );
   const hasCollateralFourth = await checkJsonPropertyValue(
      collateralFourth?.extraData ?? "",
      "HasCollateralFourth",
      true
   );

   return {
      hasCollateralSecond,
      hasCollateralSecondPreDead,
      hasCollateralSecondLive,
      hasCollateralSecondPostDead,
      hasCollateralThirdNephew,
      hasCollateralThirdUncle,
      hasCollateralFourth,
   };
};

const haveUnionStableOrContractOrDescendants = async (idReview: number) => {
   const unions = await unionService.findByReview(idReview);
   const hasNotSingle = unions.some(
      (item) => item.maritalStatus !== EMaritalStatus.Single
   );
   const hasStableUnion = unions.some((item) => item.hasStableUnion);
   const { hasDescendantsSons } = await getAllDescendatsExtraData(idReview);
   return hasNotSingle || hasStableUnion || hasDescendantsSons;
};

const goingToStep15Or16Or17 = async (idReview: number, idProcess: number) => {
   const { hasTestament } = await holderService.findByProcess(idProcess);
   if (hasTestament) return 15;
   if (await haveUnionStableOrContractOrDescendants(idReview)) return 16;
   return 17;
};
