import Button from "../button/button";
import Modal from "../modals/modalDefault";
import type { ActionButtonsProps } from "./actionButtons.types";
import { useStepNavigation } from "@src/hooks/useStepNavigation";
import { useState } from "react";
import { getUrlParam } from "@src/utils/getUrlParam";
import { useScrollToTop } from "@src/hooks/useScrollToTop";

const ActionButtons = ({
   onSubmit,
   onBack: onBackProps,
   onNext: onNextProps,
   disableNext = false,
   disableSave = false,
   disableBack = false,
   children,
}: ActionButtonsProps) => {
   const { handleNavigateToNextStage, navigateToSummary, navigateToStep } =
      useStepNavigation();
   const lastStep = getUrlParam("lastStep");
   const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

   const onNext = async () => {
      if (onNextProps) {
         onNextProps();
         return;
      }

      if (onSubmit) {
         const result = await onSubmit();
         if (!result) return;
      }

      await handleNavigateToNextStage("next");
      useScrollToTop();
   };

   const onBack = async () => {
      if (onBackProps) {
         onBackProps();
         return;
      }

      await handleNavigateToNextStage("previous");
      useScrollToTop();
   };

   const onSummary = () => {
      navigateToSummary();
   };

   const onSave = async () => {
      if (onSubmit) {
         const result = await onSubmit();
         if (!result) return;
      }
      handleOpenSaveModal(true);
   };

   const handleOpenSaveModal = (value: boolean) => {
      setIsSaveModalOpen(value);
   };

   const onClickCloseSaveModal = () => {
      onSummary();
      handleOpenSaveModal(false);
   };

   const onBackToLastStep = () => {
      navigateToStep(Number(lastStep));
   };

   return (
      <div className="border-t border-gray-200 pt-4 mt-6 flex flex-col md:flex-row md:justify-between gap-4 md:gap-0">
         <div className="w-full md:w-auto">
            <Button
               description="Voltar"
               onClick={onBack}
               style="primary-outline"
               disabled={disableBack}
               className="w-full md:w-auto"
            />
         </div>

         <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
            {lastStep && (
               <Button
                  description={`Voltar para o passo ${lastStep}`}
                  onClick={onBackToLastStep}
                  style="primary-outline"
                  className="w-full md:w-auto"
               />
            )}
            <Button
               description="Resumo"
               onClick={onSummary}
               style="primary-outline"
               className="w-full md:w-auto"
            />
            <Button
               description="Salvar"
               onClick={onSave}
               style="primary-outline"
               disabled={disableSave}
               className="w-full md:w-auto"
            />
            <Button
               description="Avançar"
               onClick={onNext}
               style="primary"
               disabled={disableNext}
               className="w-full md:w-auto"
            />
            {children}
         </div>

         <Modal
            isOpen={isSaveModalOpen}
            onClose={() => setIsSaveModalOpen(false)}
            title="Processo salvo com sucesso!"
            description="Suas informações foram salvas. Visualize em 'Meus Processos' no ícone 'Análise'."
            buttons={[
               {
                  description: "OK",
                  onClick: onClickCloseSaveModal,
                  style: "primary",
               },
            ]}
         />
      </div>
   );
};

export default ActionButtons;
