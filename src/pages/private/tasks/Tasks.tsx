import { TasksView } from "./Tasks.view";
import { useTasksController } from "./Tasks.controller";

export const Tasks = () => {
  const props = useTasksController();
  return <TasksView {...props} />;
};

export default Tasks;