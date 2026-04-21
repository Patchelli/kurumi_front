import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { routes } from "./imports";
import { Suspense } from "react";
import SecurityRoutes from "./security_routes";

const RoutesComponent = () => {
   return (
      <Router>
         <Suspense fallback={null}>
            <Routes>
               {routes.public.map((route) => (
                  <Route
                     key={route.path}
                     path={route.path}
                     element={<route.element />}
                  />
               ))}
               {routes.private.map((route) => (
                  <Route
                     key={route.path}
                     path={route.path}
                     element={<SecurityRoutes route={route} />}
                  >
                     <Route
                        key={route.path}
                        path={route.path}
                        element={<route.element />}
                     />
                  </Route>
               ))}
            </Routes>
         </Suspense>
      </Router>
   );
};

export default RoutesComponent;
