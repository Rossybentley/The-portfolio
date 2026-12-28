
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

function parseLines(value: string): string[] {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatLines(value: unknown[] | null | undefined): string {
  return (value || [])
    .map((item) => String(item))
    .join("\n");
}

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Basic project information
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<Project["category"]>("FULLSTACK");
  const [technologies, setTechnologies] = useState("");

  // Project media
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imagePublicId, setImagePublicId] = useState("");

  // Case study information
  const [role, setRole] = useState("");
  const [year, setYear] = useState("");
  const [overview, setOverview] = useState("");
  const [challenge, setChallenge] = useState("");
  const [solution, setSolution] = useState("");

  // Structured case study content
  const [features, setFeatures] = useState("");
  const [process, setProcess] = useState("");
  const [gallery, setGallery] = useState("");

  // Development showcase
  const [developmentTitle, setDevelopmentTitle] = useState("");
  const [developmentDescription, setDevelopmentDescription] = useState("");
  const [developmentImageUrl, setDevelopmentImageUrl] = useState("");
  const [developmentImagePublicId, setDevelopmentImagePublicId] = useState("");

  // Publishing
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(false);

  // Feedback
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load existing project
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

        // Basic information
        setTitle(existingProject.title);
        setDescription(existingProject.description);
        setContent(existingProject.content || "");
        setCategory(existingProject.category);
        setTechnologies(existingProject.technologies.join(", "));

        // Project media
        setLiveUrl(existingProject.liveUrl || "");
        setGithubUrl(existingProject.githubUrl || "");
        setImageUrl(existingProject.imageUrl || "");
        setImagePublicId(existingProject.imagePublicId || "");

        // Case study information
        setRole(existingProject.role || "");
        setYear(
          existingProject.year != null
            ? String(existingProject.year)
            : ""
        );
        setOverview(existingProject.overview || "");
        setChallenge(existingProject.challenge || "");
        setSolution(existingProject.solution || "");

        // Structured content
        setFeatures(formatLines(existingProject.features));
        setProcess(formatLines(existingProject.process));
        setGallery(formatLines(existingProject.gallery));

        // Development showcase
        setDevelopmentTitle(existingProject.developmentTitle || "");
        setDevelopmentDescription(
          existingProject.developmentDescription || ""
        );
        setDevelopmentImageUrl(
          existingProject.developmentImageUrl || ""
        );
        setDevelopmentImagePublicId(
          existingProject.developmentImagePublicId || ""
        );

        // Publishing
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

  // Upload project image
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

  // Update project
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
        // Basic information
        title,
        slug: createSlug(title),
        description,
        content: content || null,
        category,
        technologies: technologyList,

        // Project media
        imageUrl: imageUrl || null,
        imagePublicId: imagePublicId || null,
        liveUrl: liveUrl || null,
        githubUrl: githubUrl || null,

        // Case study information
        role: role || null,
        year: year ? Number(year) : null,
        overview: overview || null,
        challenge: challenge || null,
        solution: solution || null,

        // Structured content
        features: parseLines(features),
        process: parseLines(process),
        gallery: parseLines(gallery),

        // Development showcase
        developmentTitle: developmentTitle || null,
        developmentDescription: developmentDescription || null,
        developmentImageUrl: developmentImageUrl || null,
        developmentImagePublicId: developmentImagePublicId || null,

        // Publishing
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

          <p>Update your project information and case study.</p>
        </div>

        <Link to="/admin/projects" className="admin-secondary-button">
          <ArrowRight size={15} className="admin-back-icon" />
          <span>Back to projects</span>
        </Link>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      <form onSubmit={handleSubmit} className="admin-project-form">

        {/* PROJECT INFORMATION */}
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
              onChange={(e) =>
                setCategory(e.target.value as Project["category"])
              }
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

        {/* CASE STUDY CONTENT */}
        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Case study content</h3>
            <p>Tell the story behind the project and your contribution.</p>
          </div>

          <div className="admin-field">
            <label htmlFor="role">Your role</label>
            <input
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Full-stack Developer"
            />
          </div>

          <div className="admin-field">
            <label htmlFor="year">Project year</label>
            <input
              id="year"
              type="number"
              min="1900"
              max="2100"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2026"
            />
          </div>

          <div className="admin-field">
            <label htmlFor="overview">Project overview</label>
            <textarea
              id="overview"
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="challenge">The challenge</label>
            <textarea
              id="challenge"
              value={challenge}
              onChange={(e) => setChallenge(e.target.value)}
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="solution">Your solution</label>
            <textarea
              id="solution"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="features">Key features</label>
            <textarea
              id="features"
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder={"User authentication\nAdmin dashboard\nResponsive design"}
              rows={5}
            />
            <small>Enter one feature per line.</small>
          </div>

          <div className="admin-field">
            <label htmlFor="process">Development process</label>
            <textarea
              id="process"
              value={process}
              onChange={(e) => setProcess(e.target.value)}
              placeholder={
                "Planning and research\nUI implementation\nBackend integration\nTesting and deployment"
              }
              rows={5}
            />
            <small>Enter one development stage per line.</small>
          </div>

          <div className="admin-field">
            <label htmlFor="gallery">Gallery image URLs</label>
            <textarea
              id="gallery"
              value={gallery}
              onChange={(e) => setGallery(e.target.value)}
              placeholder={
                "https://example.com/image-1.webp\nhttps://example.com/image-2.webp"
              }
              rows={4}
            />
            <small>Enter one image URL per line.</small>
          </div>
        </div>

        {/* DEVELOPMENT SHOWCASE */}
        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Development showcase</h3>
            <p>Highlight a particular technical implementation.</p>
          </div>

          <div className="admin-field">
            <label htmlFor="developmentTitle">Section title</label>
            <input
              id="developmentTitle"
              value={developmentTitle}
              onChange={(e) => setDevelopmentTitle(e.target.value)}
              placeholder="e.g. Building the experience"
            />
          </div>

          <div className="admin-field">
            <label htmlFor="developmentDescription">
              Section description
            </label>
            <textarea
              id="developmentDescription"
              value={developmentDescription}
              onChange={(e) =>
                setDevelopmentDescription(e.target.value)
              }
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="developmentImageUrl">
              Development image URL
            </label>
            <input
              id="developmentImageUrl"
              type="url"
              value={developmentImageUrl}
              onChange={(e) => setDevelopmentImageUrl(e.target.value)}
              placeholder="https://example.com/development-image.webp"
            />
          </div>

          <div className="admin-field">
            <label htmlFor="developmentImagePublicId">
              Cloudinary public ID
            </label>
            <input
              id="developmentImagePublicId"
              value={developmentImagePublicId}
              onChange={(e) =>
                setDevelopmentImagePublicId(e.target.value)
              }
            />
          </div>
        </div>

        {/* PROJECT IMAGE */}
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

        {/* PUBLISHING OPTIONS */}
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

        {/* FORM ACTIONS */}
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
