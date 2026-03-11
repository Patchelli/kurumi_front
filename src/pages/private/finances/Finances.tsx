import { FinancesView } from "./Finances.view";
import { useFinancesController } from "./Finances.controller";

export const Finances = () => {
  const controller = useFinancesController();
  return <FinancesView {...controller} />;
};

export default Finances;