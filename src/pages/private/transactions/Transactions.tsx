import { TransactionsView } from "./Transactions.view";
import { useTransactionsController } from "./Transactions.controller";
import { CreateTransactionModal } from "./createTransactionModal";

export const Transactions = () => {
  const controller = useTransactionsController();
  return (
    <>
      <TransactionsView {...controller} />
      <CreateTransactionModal onCreate={controller.onCreateTransaction} />
    </>
  );
};

export default Transactions;
