import { privateRoutes } from "./private.imports";
import { publicRoutes } from "./public.imports";

export type TRoute = {
   path: string;
   element: React.LazyExoticComponent<React.ComponentType<any>>;
};

export const routes = {
   private: privateRoutes,
   public: publicRoutes,
};