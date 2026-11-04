import { GoalsView } from "./Goals.view";
import { useGoalsController } from "./Goals.controller";
import { CreateGoalModal } from "./createGoalModal";
import { GoalDetailModal } from "./goalDetailModal";
import Modal from "@src/components/modals/modalDefault";

export const Goals = () => {
  const controller = useGoalsController();
  return (
    <>
      <GoalsView {...controller} />
      <CreateGoalModal onCreate={controller.onCreateGoal} />
      <GoalDetailModal goal={controller.selectedGoal} sourceBalances={controller.moneySourceBalances} onClose={controller.onCloseGoalDetails} onTransaction={controller.onGoalTransaction} onUpdate={controller.onUpdateGoal} />
      <Modal
        isOpen={Boolean(controller.goalToDelete)}
        onClose={controller.onCancelDeleteGoal}
        title="Excluir meta?"
        description={<>A meta “{controller.goalToDelete?.title}” será excluída.</>}
        buttons={[
          { description: "Cancelar", style: "secondary-outline", onClick: controller.onCancelDeleteGoal },
          { description: "Excluir", style: "primary", onClick: controller.onConfirmDeleteGoal },
        ]}
      />
    </>
  );
};

export default Goals;
