import { getLocalStorageProperty } from "../utils/localStorageProperty";
import { Navigate, Outlet } from "react-router-dom";
import { TRoute } from "./imports";

const SecurityRoutes = ({ route }: { route: TRoute }) => {
   const accessToken = getLocalStorageProperty("session", "accessToken");
   if (!accessToken) {
      return <Navigate to={`/login?redirect=${route.path}`} />;
   }

   return <Outlet />;
};

export default SecurityRoutes;
