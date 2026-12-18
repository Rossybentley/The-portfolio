import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  getAdminProjects,
  updateProject,
  type Project,
} from "../services/project.service";

import { ArrowRight } from "../components/Icons";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("FULLSTACK");
  const [technologies, setTechnologies] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imagePublicId, setImagePublicId] = useState("");
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        if (!id) {
          throw new Error("Project ID is missing.");
        }

        const projects = await getAdminProjects();
        const existingProject = projects.find((item) => item.id === id);

        if (!existingProject) {
          throw new Error("Project not found.");
        }

        setProject(existingProject);
        setTitle(existingProject.title);
        setDescription(existingProject.description);
        setContent(existingProject.content || "");
        setCategory(existingProject.category);
        setTechnologies(existingProject.technologies.join(", "));
        setLiveUrl(existingProject.liveUrl || "");
        setGithubUrl(existingProject.githubUrl || "");
        setImageUrl(existingProject.imageUrl || "");
        setImagePublicId(existingProject.imagePublicId || "");
        setFeatured(existingProject.featured);
        setPublished(existingProject.published);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load project."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleImageUpload = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Only JPEG, PNG and WebP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(
        `${API_URL}/api/uploads/project-image`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image upload failed.");
      }

      setImageUrl(data.imageUrl);
      setImagePublicId(data.imagePublicId);
      setSuccess("New image uploaded successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!id) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const technologyList = technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      if (technologyList.length === 0) {
        throw new Error("Add at least one technology.");
      }

      await updateProject(id, {
        title,
        slug: createSlug(title),
        description,
        content,
        category: category as Project["category"],
        technologies: technologyList,
        imageUrl: imageUrl || null,
        imagePublicId: imagePublicId || null,
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,
        featured,
        published,
      });

      navigate("/admin/projects");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update project."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-empty-state">Loading project...</div>;
  }

  if (!project) {
    return (
      <div className="admin-error">
        {error || "Project not found."}
        <br />
        <Link to="/admin/projects">Return to projects</Link>
      </div>
    );
  }

  return (
    <section className="admin-add-project">
      <div className="admin-page-intro">
        <div>
          <span className="admin-eyebrow">PORTFOLIO CONTENT</span>

          <h2>
            Edit project<span>.</span>
          </h2>

          <p>Update your project information and settings.</p>
        </div>

        <Link to="/admin/projects" className="admin-secondary-button">
          <ArrowRight size={15} className="admin-back-icon" />
          <span>Back to projects</span>
        </Link>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      <form onSubmit={handleSubmit} className="admin-project-form">
        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Project information</h3>
            <p>Update the basic project information.</p>
          </div>

          <div className="admin-field">
            <label htmlFor="title">Project title *</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              minLength={2}
            />
          </div>

          <div className="admin-field">
            <label>Project slug</label>
            <input value={createSlug(title)} readOnly />
          </div>

          <div className="admin-field">
            <label htmlFor="description">Short description *</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              minLength={10}
              rows={4}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="content">Detailed project content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="FULLSTACK">Fullstack</option>
              <option value="FRONTEND">Frontend</option>
              <option value="BACKEND">Backend</option>
              <option value="MOBILE">Mobile</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div className="admin-field">
            <label htmlFor="technologies">Technologies *</label>
            <input
              id="technologies"
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
              required
            />
            <small>Separate technologies with commas.</small>
          </div>
        </div>

        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Project image</h3>
            <p>Replace the existing image if necessary.</p>
          </div>

          <label className="admin-image-upload">
            {imageUrl ? (
              <img src={imageUrl} alt="Project preview" />
            ) : (
              <>
                <span>＋</span>
                <strong>
                  {uploading ? "Uploading..." : "Choose project image"}
                </strong>
                <small>JPEG, PNG or WebP. Maximum 5MB.</small>
              </>
            )}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageUpload}
              disabled={uploading}
              hidden
            />
          </label>

          {imageUrl && (
            <button
              type="button"
              className="admin-remove-image"
              onClick={() => {
                setImageUrl("");
                setImagePublicId("");
                setSuccess("");
              }}
            >
              Remove selected image
            </button>
          )}

          <div className="admin-field">
            <label htmlFor="liveUrl">Live website URL</label>
            <input
              id="liveUrl"
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://example.com"
            />
          </div>

          <div className="admin-field">
            <label htmlFor="githubUrl">GitHub repository URL</label>
            <input
              id="githubUrl"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username/project"
            />
          </div>
        </div>

        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Publishing options</h3>
            <p>Control how this project appears on your portfolio.</p>
          </div>

          <label className="admin-checkbox">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />

            <span>
              <strong>Featured project</strong>
              <small>Highlight this project on your portfolio.</small>
            </span>
          </label>

          <label className="admin-checkbox">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
            />

            <span>
              <strong>Publish project</strong>
              <small>Make this project visible to visitors.</small>
            </span>
          </label>
        </div>

        <div className="admin-form-actions">
          <button
            type="button"
            className="admin-secondary-button"
            onClick={() => navigate("/admin/projects")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="admin-primary-button"
            disabled={saving || uploading}
          >
            <span>{saving ? "Saving changes..." : "Update project"}</span>
            {!saving && <ArrowRight size={16} />}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditProject;