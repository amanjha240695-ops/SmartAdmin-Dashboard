

import Dashboard from "./pages/Dashboard/Dashboard";
import Feed from "./pages/Feed/Feed";
import Analytics from "./pages/Analytics/Analytics";
import Report from "./pages/Reports/Report";
import Settings from "./pages/Settings/Setting";
import MainLayout from "./layout/MainLayout";

export const routes = [
  {
    path: "/",
    element: (
      <MainLayout>
        <Dashboard />
      </MainLayout>
    ),
  },
  {
    path: "/feed",
    element: (
      <MainLayout>
        <Feed />
      </MainLayout>
    ),
  },
  {
    path: "/analytics",
    element: (
      <MainLayout>
        <Analytics />
      </MainLayout>
    ),
  },
  {
    path: "/reports",
    element: (
      <MainLayout>
        <Report />
      </MainLayout>
    ),
  },
  {
    path: "/settings",
    element: (
      <MainLayout>
        <Settings />
      </MainLayout>
    ),
  },
];
export default routes;