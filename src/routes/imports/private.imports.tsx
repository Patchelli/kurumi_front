import { lazy } from "react";
import { TRoute } from "./index";

export const privateRoutes: TRoute[] = [
  {
    path: "/",
    element: lazy(() =>
      import("../../pages/private/home/Home").then((module) => ({
        default: module.Home,
      }))
    ),
  },
  {
    path: "/home",
    element: lazy(() =>
      import("../../pages/private/home/Home").then((module) => ({
        default: module.Home,
      }))
    ),
  },
  {
    path: "/tasks",
    element: lazy(() =>
      import("../../pages/private/tasks/Tasks").then((module) => ({
        default: module.Tasks,
      }))
    ),
  },
  {
    path: "/finances",
    element: lazy(() =>
      import("../../pages/private/finances/Finances").then((module) => ({
        default: module.Finances,
      }))
    ),
  },
  {
    path: "/calendar",
    element: lazy(() =>
      import("../../pages/private/calendar/Calendar").then((module) => ({
        default: module.Calendar,
      }))
    ),
  },
  {
    path: "/animals",
    element: lazy(() =>
      import("../../pages/private/animals/Animals").then((module) => ({
        default: module.Animals,
      }))
    ),
  },
  {
    path: "/goals",
    element: lazy(() =>
      import("../../pages/private/goals/Goals").then((module) => ({
        default: module.Goals,
      }))
    ),
  },
  {
    path: "/profile",
    element: lazy(() =>
      import("../../pages/private/profile/Profile").then((module) => ({
        default: module.Profile,
      }))
    ),
  },
  {
    path: "/settings",
    element: lazy(() =>
      import("../../pages/private/settings/Settings").then((module) => ({
        default: module.Settings,
      }))
    ),
  },
  {
    path: "/mentored",
    element: lazy(() =>
      import("../../pages/private/mentored/Mentored").then((module) => ({
        default: module.Mentored,
      }))
    ),
  },
];
