import { lazy } from "react";
import { TRoute } from "./index";

export const publicRoutes: TRoute[] = [
  {
    path: "/",
    element: lazy(() => import("../../pages/public/index/index")),
  },
  {
    path: "/login",
    element: lazy(() => import("../../pages/public/login/login")),
  },
  {
    path: "/register",
    element: lazy(() => import("../../pages/public/register/register")),
  },
  {
    path: "/not-found",
    element: lazy(() =>
      import("../../pages/public/not-found/not-found").then((module) => ({
        default: module.NotFound,
      }))
    ),
  },
  {
    path: "*",
    element: lazy(() =>
      import("../../pages/public/not-found/not-found").then((module) => ({
        default: module.NotFound,
      }))
    ),
  },
  {
    path: "/not-authorized",
    element: lazy(() =>
      import("../../pages/public/not-authorized/not-authorized").then(
        (module) => ({
          default: module.NotAuthorized,
        })
      )
    ),
  },
];
