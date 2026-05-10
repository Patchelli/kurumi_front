import { useCreateTaskModalController } from "./CreateTaskModal.controller";
import { TCreateTaskModalProps } from "./CreateTaskModal.types";
import { CreateTaskModalView } from "./CreateTaskModal.view";

export const CreateTaskModal = (props: TCreateTaskModalProps) => {
  const controller = useCreateTaskModalController(props);

  if (!controller.isOpen) return null;

  return <CreateTaskModalView {...controller} />;
};
