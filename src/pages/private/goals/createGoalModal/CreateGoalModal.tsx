import { useCreateGoalModalController } from "./CreateGoalModal.controller";
import { TCreateGoalModalProps } from "./CreateGoalModal.types";
import { CreateGoalModalView } from "./CreateGoalModal.view";

export const CreateGoalModal = (props: TCreateGoalModalProps) => {
  const controller = useCreateGoalModalController(props);

  if (!controller.isOpen) return null;

  return <CreateGoalModalView {...controller} />;
};
