import { NavLink, useNavigate } from "react-router-dom";

const navigation = [
  {
    label: "Overview",
    path: "/admin/dashboard",
    icon: "◫",
  },
  {
    label: "Projects",
    path: "/admin/projects",
    icon: "▤",
  },
  {
    label: "Add New Project",
    path: "/admin/projects/new",
    icon: "+",
  },
  {
    label: "Media Library",
    path: "/admin/media",
    icon: "▧",
  },
  {
    label: "Settings",
    path: "/admin/settings",
    icon: "⚙",
  },
];

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      navigate("/admin", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <span className="admin-brand-mark">E.</span>

        <div>
          <h2>EMEKA</h2>
          <span>ADMINISTRATION</span>
        </div>
      </div>

      <div className="admin-sidebar-section">
        <span className="admin-sidebar-label">WORKSPACE</span>

        <nav>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin/dashboard"}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? "active" : ""}`
              }
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="admin-sidebar-bottom">
        <button onClick={() => navigate("/")}>
          <span>↗</span>
          View Portfolio
        </button>

        <button onClick={handleLogout} className="admin-logout">
          <span>⇥</span>
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;