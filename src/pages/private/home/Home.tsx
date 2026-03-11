import { HomeView } from "./Home.view";
import { useHomeController } from "./Home.controller";

export const Home = () => {
   const props = useHomeController();
   return <HomeView {...props} />;
};
