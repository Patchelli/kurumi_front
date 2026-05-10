import { useCreateTransactionModalController } from "./CreateTransactionModal.controller";
import { TCreateTransactionModalProps } from "./CreateTransactionModal.types";
import { CreateTransactionModalView } from "./CreateTransactionModal.view";

export const CreateTransactionModal = (
  props: TCreateTransactionModalProps
) => {
  const controller = useCreateTransactionModalController(props);

  if (!controller.isOpen) return null;

  return <CreateTransactionModalView {...controller} />;
};
