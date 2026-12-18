import { NavLink, useNavigate } from "react-router-dom";
import {
  DashboardIcon,
  FolderIcon,
  PlusIcon,
  ImageIcon,
  SettingsIcon,
  ExternalLink,
  LogOut,
} from "../Icons";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const navigation = [
  {
    label: "Overview",
    path: "/admin/dashboard",
    icon: DashboardIcon,
  },
  {
    label: "Projects",
    path: "/admin/projects",
    icon: FolderIcon,
  },
  {
    label: "Add New Project",
    path: "/admin/projects/new",
    icon: PlusIcon,
  },
  {
    label: "Media Library",
    path: "/admin/media",
    icon: ImageIcon,
  },
  {
    label: "Settings",
    path: "/admin/settings",
    icon: SettingsIcon,
  },
];

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        console.error("Server logout failed.");
      }
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      navigate("/admin", { replace: true });
    }
  };

  return (
    <aside className="admin-sidebar">
      {/* Brand */}
      <div className="admin-sidebar-brand">
        <span className="admin-brand-mark">E.</span>

        <div>
          <h2>EMEKA</h2>
          <span>ADMINISTRATION</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="admin-sidebar-section">
        <span className="admin-sidebar-label">WORKSPACE</span>

        <nav aria-label="Admin navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin/dashboard"}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? "active" : ""}`
                }
              >
                <span className="admin-nav-icon">
                  <Icon size={18} />
                </span>

                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="admin-sidebar-bottom">
        <button
          type="button"
          onClick={() => navigate("/")}
        >
          <ExternalLink size={17} />
          <span>View Portfolio</span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="admin-logout"
        >
          <LogOut size={17} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;