import { FinancesView } from "./Finances.view";
import { useFinancesController } from "./Finances.controller";
import { CreateTransactionModal } from "../transactions/createTransactionModal";
import { DistributeValuesModal } from "./distributeValuesModal";

export const Finances = () => {
  const controller = useFinancesController();
  return (
    <>
      <FinancesView {...controller} />
      <CreateTransactionModal onCreate={controller.transactions.onCreateTransaction} />
      <DistributeValuesModal />
    </>
  );
};

export default Finances;
