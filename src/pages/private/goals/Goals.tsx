import { GoalsView } from "./Goals.view";
import { useGoalsController } from "./Goals.controller";

export const Goals = () => {
  const controller = useGoalsController();
  return <GoalsView {...controller} />;
};

export default Goals;
