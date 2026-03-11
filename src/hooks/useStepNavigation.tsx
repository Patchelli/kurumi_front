import { getUrlParam } from "@src/utils/getUrlParam";
import { useNavigate } from "react-router-dom";
import {
   handleChangeStepService,
   TDirectionNavigationTo,
} from "@business/service/HandleChangeStep";
import { useCallback } from "react";

export const useStepNavigation = () => {
   const navigate = useNavigate();
   const reviewId = getUrlParam("reviewId");
   const processId = getUrlParam("processId");
   const currentStep = getUrlParam("step");

   const handleNavigateToNextStage = useCallback(
      async (direction: TDirectionNavigationTo) => {
         if (Number(currentStep) === 1 && direction === "previous") {
            navigate(`/process/${processId}`);
            return;
         }

         const step = await handleChangeStepService({
            step: Number(currentStep),
            goingTo: direction,
            idReview: Number(reviewId),
            idProcess: Number(processId),
         });
         if (step === 22) {
            navigate(
               `/review/summary?reviewId=${reviewId}&processId=${processId}`
            );
         } else {
            navigate(
               `/review/form?step=${step}&reviewId=${reviewId}&processId=${processId}`
            );
         }
      },
      [processId, reviewId]
   );

   const navigateToSummary = useCallback(() => {
      navigate(`/review/summary?reviewId=${reviewId}&processId=${processId}`);
   }, [reviewId, processId]);

   const navigateToStep = useCallback(
      (step: number) => {
         navigate(
            `/review/form?step=${step}&reviewId=${reviewId}&processId=${processId}`
         );
      },
      [reviewId, processId]
   );

   return { handleNavigateToNextStage, navigateToSummary, navigateToStep };
};
