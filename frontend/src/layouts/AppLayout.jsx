import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Button, Toast } from "../components/ui/UiComponents";
import { useAuth } from "../hooks/useAuth";
import { useJob } from "../hooks/useJob";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/analyze", label: "Analyze Job" },
  { to: "/applications", label: "Applications" },
  { to: "/profile", label: "My Profile" },
  { to: "/settings", label: "Settings" },
];

export function AppLayout() {
  const { user, isDemo, logout } = useAuth();
  const { toast } = useJob();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="layout-root">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-dot" />
          <strong>Finder</strong>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="layout-main">
        <header className="topbar">
          <div className="topbar-left">
            <span className="mobile-brand">Finder</span>
            {isDemo && <span className="demo-banner">Demo mode</span>}
          </div>
          <div className="topbar-right">
            <span className="user-email">{user?.email}</span>
            <Button variant="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </header>

        <main className="page-container">
          <Outlet />
        </main>
      </div>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? "bottom-link active" : "bottom-link")}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <Toast toast={toast} />
    </div>
  );
}
