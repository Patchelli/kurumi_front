import { useCompleteTaskModalController } from "./CompleteTaskModal.controller";
import { TCompleteTaskModalProps } from "./CompleteTaskModal.types";
import { CompleteTaskModalView } from "./CompleteTaskModal.view";

export const CompleteTaskModal = (props: TCompleteTaskModalProps) => {
  const controller = useCompleteTaskModalController(props);

  if (!controller.isOpen || !controller.task || !controller.form) return null;

  return (
    <CompleteTaskModalView
      task={controller.task}
      form={controller.form}
      onClose={controller.onClose}
      onSubmit={controller.onSubmit}
      onFieldChange={controller.onFieldChange}
      isSubmitting={controller.isSubmitting}
      error={controller.error}
      goals={controller.goals}
    />
  );
};
