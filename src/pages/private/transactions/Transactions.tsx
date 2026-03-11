import { TransactionsView } from "./Transactions.view";
import { useTransactionsController } from "./Transactions.controller";

export const Transactions = () => {
  const controller = useTransactionsController();
  return <TransactionsView {...controller} />;
};

export default Transactions;
