import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  getAdminProjects,
  updateProject,
  deleteProject,
  type Project,
} from "../services/project.service";

type ProjectFilter = "ALL" | "PUBLISHED" | "DRAFT";

function ProjectsManagement() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("ALL");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setError("");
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

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "ALL" ||
        (filter === "PUBLISHED" && project.published) ||
        (filter === "DRAFT" && !project.published);

      return matchesSearch && matchesFilter;
    });
  }, [projects, search, filter]);

  // Publish or unpublish a project
  const handleTogglePublish = async (project: Project) => {
    try {
      setActionLoading(project.id);
      setError("");

      await updateProject(project.id, {
        published: !project.published,
      });

      setProjects((current) =>
        current.map((item) =>
          item.id === project.id
            ? { ...item, published: !item.published }
            : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update project status."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // Delete a project
  const handleDelete = async (project: Project) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${project.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setActionLoading(project.id);
      setError("");

      await deleteProject(project.id);

      setProjects((current) =>
        current.filter((item) => item.id !== project.id)
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete project."
      );
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <section className="admin-projects-page">
      <div className="admin-page-intro">
        <div>
          <span className="admin-eyebrow">PORTFOLIO CONTENT</span>

          <h2>
            All projects<span>.</span>
          </h2>

          <p>Manage and organize your portfolio projects.</p>
        </div>

        <Link
          to="/admin/projects/new"
          className="admin-primary-button"
        >
          + Add new project
        </Link>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <div className="admin-project-toolbar">
        <input
          type="search"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value as ProjectFilter)
          }
        >
          <option value="ALL">All projects</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Drafts</option>
        </select>
      </div>

      {loading ? (
        <div className="admin-empty-state">
          Loading projects...
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="admin-empty-state">
          <span>＋</span>
          <h3>No projects found.</h3>
          <p>Try another search or add a new project.</p>
        </div>
      ) : (
        <div className="admin-project-table">
          <div className="admin-project-table-header">
            <span>PROJECT</span>
            <span>CATEGORY</span>
            <span>STATUS</span>
            <span>FEATURED</span>
            <span>ACTIONS</span>
          </div>

          {filteredProjects.map((project) => (
            <div
              className="admin-project-row"
              key={project.id}
            >
              <div className="admin-project-name">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                  />
                ) : (
                  <div className="admin-project-placeholder">
                    {project.title.charAt(0)}
                  </div>
                )}

                <div>
                  <strong>{project.title}</strong>
                  <span>/{project.slug}</span>
                </div>
              </div>

              <span className="admin-project-category">
                {project.category}
              </span>

              <span
                className={`admin-project-status ${
                  project.published ? "published" : "draft"
                }`}
              >
                {project.published ? "Published" : "Draft"}
              </span>

              <span className="admin-project-featured">
                {project.featured ? "Yes" : "No"}
              </span>

              <div className="admin-project-actions">
                <Link
                  to={`/admin/projects/edit/${project.id}`}
                  className="edit"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleTogglePublish(project)}
                  disabled={actionLoading === project.id}
                >
                  {actionLoading === project.id
                    ? "Please wait..."
                    : project.published
                      ? "Unpublish"
                      : "Publish"}
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(project)}
                  disabled={actionLoading === project.id}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="admin-project-count">
        Showing {filteredProjects.length} of {projects.length} projects
      </div>
    </section>
  );
}

export default ProjectsManagement;