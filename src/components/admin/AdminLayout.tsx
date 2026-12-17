import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import "../../styles/admin.css";

interface Admin {
  id: string;
  email: string;
}

export interface AdminOutletContext {
  admin: Admin;
}

function AdminLayout() {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const API_URL =
          import.meta.env.VITE_API_URL || "http://localhost:5000";

        const response = await fetch(`${API_URL}/api/auth/me`, {
          credentials: "include",
        });

        if (!response.ok) {
          setAuthenticated(false);
          return;
        }

        const data = await response.json();

        if (!data.admin) {
          setAuthenticated(false);
          return;
        }

        setAdmin(data.admin);
        setAuthenticated(true);
      } catch (error) {
        console.error("Session verification failed:", error);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  if (loading) {
    return (
      <div className="admin-loading">
        <span>VERIFYING ACCESS...</span>
      </div>
    );
  }

  if (!authenticated || !admin) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-main">
        <AdminHeader
          title="Dashboard"
          description="Manage your portfolio and projects."
          adminEmail={admin.email}
        />

        <main className="admin-content">
          <Outlet context={{ admin } satisfies AdminOutletContext} />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;