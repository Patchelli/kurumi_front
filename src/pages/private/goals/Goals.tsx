import { GoalsView } from "./Goals.view";
import { useGoalsController } from "./Goals.controller";
import { CreateGoalModal } from "./createGoalModal";
import { GoalDetailModal } from "./goalDetailModal";

export const Goals = () => {
  const controller = useGoalsController();
  return (
    <>
      <GoalsView {...controller} />
      <CreateGoalModal onCreate={controller.onCreateGoal} />
      <GoalDetailModal goal={controller.selectedGoal} onClose={controller.onCloseGoalDetails} />
    </>
  );
};

export default Goals;
