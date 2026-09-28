import { TasksView } from "./Tasks.view";
import { useTasksController } from "./Tasks.controller";
import { CompleteTaskModal } from "./completeTaskModal";
import { CreateTaskModal } from "./createTaskModal";

export const Tasks = () => {
  const props = useTasksController();
  return (
    <>
      <TasksView {...props} />
      <CreateTaskModal onCreate={props.onCreateTask} onUpdate={props.onUpdateTask} loadPartners={props.loadPartners} />
      <CompleteTaskModal onComplete={props.onCompleteTask} />
    </>
  );
};

export default Tasks;
