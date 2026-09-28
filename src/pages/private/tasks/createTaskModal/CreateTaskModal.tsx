import { useCreateTaskModalController } from "./CreateTaskModal.controller";
import { TCreateTaskModalProps } from "./CreateTaskModal.types";
import { CreateTaskModalConnectedView } from "./CreateTaskModal.connected.view";

export const CreateTaskModal = (props: TCreateTaskModalProps) => {
  const controller = useCreateTaskModalController(props);

  if (!controller.isOpen) return null;

  return <CreateTaskModalConnectedView {...controller} />;
};
