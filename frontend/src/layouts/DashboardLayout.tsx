import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";
import { MobileNav } from "../components/layout/MobileNav";
import { useAuth } from "../hooks/useAuth";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/applications": "Applications",
  "/profile": "Profile",
};

function getTitle(pathname: string) {
  const match = Object.keys(PAGE_TITLES).find((key) =>
    pathname.startsWith(key)
  );
  return match ? PAGE_TITLES[match] : "JobTrail";
}

export function DashboardLayout() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-ink/50">
        กำลังโหลด...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar />
      <div className="flex-1 min-w-0 pb-16 md:pb-0">
        <Navbar title={getTitle(location.pathname)} />
        <main className="px-6 md:px-8 py-6">
          <Outlet />
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
