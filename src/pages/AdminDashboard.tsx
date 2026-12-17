import { useEffect, useState } from "react";
import { useOutletContext, Link } from "react-router-dom";

import type { AdminOutletContext } from "../components/admin/AdminLayout";
import {
  getAdminProjects,
  type Project,
} from "../services/project.service";

function AdminDashboard() {
  const { admin } = useOutletContext<AdminOutletContext>();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getAdminProjects();
        setProjects(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load projects."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const published = projects.filter((project) => project.published).length;
  const drafts = projects.filter((project) => !project.published).length;
  const featured = projects.filter((project) => project.featured).length;

  const stats = [
    {
      label: "TOTAL PROJECTS",
      value: projects.length,
      description: "All portfolio projects",
    },
    {
      label: "PUBLISHED",
      value: published,
      description: "Live on your portfolio",
    },
    {
      label: "DRAFTS",
      value: drafts,
      description: "Unpublished projects",
    },
    {
      label: "FEATURED",
      value: featured,
      description: "Highlighted projects",
    },
  ];

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  return (
    <div className="admin-dashboard">
      <div className="admin-welcome">
        <span className="admin-eyebrow">OVERVIEW</span>

        <h2>
          Welcome back<span>.</span>
        </h2>

        <p>
          You're signed in as <strong>{admin.email}</strong>.
          Here's your portfolio workspace.
        </p>
      </div>

      {error && (
        <div className="admin-error">
          {error}
        </div>
      )}

      <div className="admin-stats-grid">
        {stats.map((stat) => (
          <div className="admin-stat-card" key={stat.label}>
            <span>{stat.label}</span>

            <h3>
              {loading ? "—" : stat.value}
            </h3>

            <p>{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="admin-section-heading">
        <div>
          <span className="admin-eyebrow">YOUR WORK</span>
          <h2>Recent projects</h2>
        </div>

        <Link to="/admin/projects">
          View all projects ↗
        </Link>
      </div>

      {loading ? (
        <div className="admin-empty-state">
          Loading your projects...
        </div>
      ) : recentProjects.length === 0 ? (
        <div className="admin-empty-state">
          <span>＋</span>
          <h3>No projects yet.</h3>
          <p>Start by adding your first portfolio project.</p>

          <Link to="/admin/projects/new">
            Add your first project ↗
          </Link>
        </div>
      ) : (
        <div className="admin-recent-projects">
          {recentProjects.map((project) => (
            <div className="admin-recent-project" key={project.id}>
              <div>
                <h3>{project.title}</h3>
                <span>{project.category}</span>
              </div>

              <span
                className={`admin-project-status ${
                  project.published ? "published" : "draft"
                }`}
              >
                {project.published ? "Published" : "Draft"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;