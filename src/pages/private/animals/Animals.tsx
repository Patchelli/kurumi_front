import { useAnimalsController } from "./Animals.controller";
import { AnimalsView } from "./Animals.view";

export const Animals = () => {
  const props = useAnimalsController();
  return <AnimalsView {...props} />;
};

export default Animals;
