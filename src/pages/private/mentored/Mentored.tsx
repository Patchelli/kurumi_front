import { MentoredView } from "./Mentored.view";
import { useMentoredController } from "./Mentored.controller";
import { CreateTaskModal } from "@pages/private/tasks/createTaskModal";

export const Mentored = () => {
  const props = useMentoredController();
  return <><MentoredView {...props} /><CreateTaskModal onCreate={props.createTask} onUpdate={props.updateTask} loadPartners={props.loadPartners} /></>;
};

export default Mentored;
