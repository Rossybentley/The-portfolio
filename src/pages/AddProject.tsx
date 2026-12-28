
import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ExternalLink } from "../components/Icons";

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

function AddProject() {
  const navigate = useNavigate();

  // Basic project information
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("FULLSTACK");
  const [technologies, setTechnologies] = useState("");

  // Project links and media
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

  // Publishing options
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(false);

  // Form states
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Upload project image to Cloudinary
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
      setSuccess("Image uploaded successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  // Create project
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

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

      const payload = {
        // Basic information
        title,
        slug: createSlug(title),
        description,
        content: content || undefined,
        category,
        technologies: technologyList,

        // Project media
        imageUrl: imageUrl || undefined,
        imagePublicId: imagePublicId || undefined,
        liveUrl: liveUrl || undefined,
        githubUrl: githubUrl || undefined,

        // Case study information
        role: role || undefined,
        year: year ? Number(year) : undefined,
        overview: overview || undefined,
        challenge: challenge || undefined,
        solution: solution || undefined,

        // Structured case study content
        features: parseLines(features),
        process: parseLines(process),
        gallery: parseLines(gallery),

        // Development showcase
        developmentTitle: developmentTitle || undefined,
        developmentDescription: developmentDescription || undefined,
        developmentImageUrl: developmentImageUrl || undefined,
        developmentImagePublicId: developmentImagePublicId || undefined,

        // Publishing
        featured,
        published,
      };

      const response = await fetch(`${API_URL}/api/projects`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create project.");
      }

      navigate("/admin/projects");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="admin-add-project">
      <div className="admin-page-intro">
        <div>
          <span className="admin-eyebrow">PORTFOLIO CONTENT</span>
          <h2>
            Add new project<span>.</span>
          </h2>
          <p>Create and publish a new portfolio project.</p>
        </div>

        <Link to="/admin/projects" className="admin-secondary-button">
          <ArrowRight size={15} className="admin-back-icon" />
          <span>Back to projects</span>
        </Link>
      </div>

      {error && <div className="admin-error">{error}</div>}
      {success && <div className="admin-success">{success}</div>}

      <form onSubmit={handleSubmit} className="admin-project-form">

        {/* BASIC PROJECT INFORMATION */}
        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Project information</h3>
            <p>Basic information about your project.</p>
          </div>

          <div className="admin-field">
            <label htmlFor="title">Project title *</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. The Layer Haus"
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
              placeholder="Briefly describe what you built..."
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
              placeholder="Additional project details..."
              rows={6}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="category">Category *</label>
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
              placeholder="React, TypeScript, Node.js, PostgreSQL"
              required
            />
            <small>Separate technologies with commas.</small>
          </div>
        </div>

        {/* CASE STUDY INFORMATION */}
        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Case study content</h3>
            <p>
              Tell the story behind the project and your contribution.
            </p>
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
              placeholder="Explain the project, its purpose and what you built..."
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="challenge">The challenge</label>
            <textarea
              id="challenge"
              value={challenge}
              onChange={(e) => setChallenge(e.target.value)}
              placeholder="What problem were you solving?"
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="solution">Your solution</label>
            <textarea
              id="solution"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="How did you approach and solve the problem?"
              rows={5}
            />
          </div>

          <div className="admin-field">
            <label htmlFor="features">Key features</label>
            <textarea
              id="features"
              value={features}
              onChange={(e) => setFeatures(e.target.value)}
              placeholder={
                "User authentication\nAdmin dashboard\nResponsive design"
              }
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
            <p>
              Highlight a particular development detail or technical decision.
            </p>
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
              placeholder="Explain an interesting technical aspect of the project..."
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
              placeholder="Optional Cloudinary public ID"
            />
          </div>
        </div>

        {/* PROJECT IMAGE */}
        <div className="admin-form-panel">
          <div className="admin-form-panel-heading">
            <h3>Project image</h3>
            <p>Upload an image to Cloudinary.</p>
          </div>

          <label className="admin-image-upload">
            {imageUrl ? (
              <img src={imageUrl} alt="Project preview" />
            ) : (
              <>
                <span className="admin-upload-icon">+</span>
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
              <small>
                Highlight this project on your portfolio.
              </small>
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
              <small>
                Make this project visible to visitors.
              </small>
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
            <span>
              {saving ? "Saving project..." : "Save project"}
            </span>
            {!saving && <ExternalLink size={15} />}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddProject;
