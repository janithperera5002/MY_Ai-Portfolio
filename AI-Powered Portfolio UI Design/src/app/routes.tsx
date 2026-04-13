import { createBrowserRouter, Outlet } from "react-router";
import { PortfolioPage } from "./pages/PortfolioPage";
import { AdminDashboard } from "./pages/AdminDashboard";

function AppLayout() {
  return (
    <div className="min-h-screen bg-[#0a0f1a] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans overflow-x-hidden">
      <Outlet />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: PortfolioPage },
      { path: "admin", Component: AdminDashboard },
    ],
  },
]);
