import { useEffect, useState } from "react";
import "../styles/admin.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

interface MediaImage {
  publicId: string;
  imageUrl: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  createdAt: string;
  inUse: boolean;
  usedBy: string | null;
}

function MediaLibrary() {
  const [images, setImages] = useState<MediaImage[]>([]);
  const [selectedImage, setSelectedImage] =
    useState<MediaImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
const [filter, setFilter] = useState<"ALL" | "IN_USE" | "UNUSED">("ALL");
const [sort, setSort] = useState<"NEWEST" | "OLDEST" | "LARGEST" | "SMALLEST">("NEWEST");

  async function requestImages(): Promise<MediaImage[]> {
    const response = await fetch(
      `${API_URL}/api/uploads/project-images`,
      { credentials: "include" }
    );

    if (!response.ok) {
      throw new Error("Failed to load images.");
    }

    const data = await response.json();
    return data.images;
  }

  async function fetchImages() {
    setLoading(true);
    setError("");

    try {
      setImages(await requestImages());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    void requestImages()
      .then((loadedImages) => {
        if (!cancelled) setImages(loadedImages);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Something went wrong."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      setMessage("");
      setError("");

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

      setMessage("Image uploaded successfully.");
      await fetchImages();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed."
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function copyImageUrl(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Image URL copied.");
      setError("");
    } catch {
      setError("Could not copy image URL.");
    }
  }

  async function handleDelete(image: MediaImage) {
    if (image.inUse) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this image?"
    );

    if (!confirmed) return;

    try {
      setDeleting(image.publicId);
      setError("");
      setMessage("");

      const response = await fetch(
        `${API_URL}/api/uploads/project-image`,
        {
          method: "DELETE",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            publicId: image.publicId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Image deletion failed.");
      }

      setImages((current) =>
        current.filter((item) => item.publicId !== image.publicId)
      );

      setSelectedImage(null);
      setMessage("Image deleted successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Deletion failed."
      );
    } finally {
      setDeleting(null);
    }
  }

  function formatFileSize(bytes: number) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }
const filteredImages = images
  .filter((image) => {
    const matchesSearch =
      image.publicId.toLowerCase().includes(search.toLowerCase()) ||
      image.usedBy?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "ALL" ||
      (filter === "IN_USE" && image.inUse) ||
      (filter === "UNUSED" && !image.inUse);

    return matchesSearch && matchesFilter;
  })
  .sort((a, b) => {
    switch (sort) {
      case "OLDEST":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "LARGEST":
        return b.bytes - a.bytes;
      case "SMALLEST":
        return a.bytes - b.bytes;
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });
  return (
    <section className="media-library">
      <div className="media-library-heading">
        <div>
          <span className="admin-eyebrow">ASSETS</span>
          <h1>Media Library</h1>
          <p>Manage images uploaded to your portfolio.</p>
        </div>

        <label className="media-upload-button">
          {uploading ? "Uploading..." : "Upload Image"}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            disabled={uploading}
            hidden
          />
        </label>
      </div>

      <div className="media-library-stats">
        <div>
          <span>Total images</span>
          <strong>{images.length}</strong>
        </div>

        <div>
          <span>In use</span>
          <strong>
            {images.filter((image) => image.inUse).length}
          </strong>
        </div>

        <div>
          <span>Unused</span>
          <strong>
            {images.filter((image) => !image.inUse).length}
          </strong>
        </div>
      </div>

      {message && <div className="media-message">{message}</div>}
      {error && <div className="media-error">{error}</div>}

      <div className="media-toolbar">
  <input
    type="search"
    placeholder="Search images or project names..."
    value={search}
    onChange={(event) => setSearch(event.target.value)}
  />

  <select
    value={filter}
    onChange={(event) =>
      setFilter(event.target.value as "ALL" | "IN_USE" | "UNUSED")
    }
  >
    <option value="ALL">All images</option>
    <option value="IN_USE">In use</option>
    <option value="UNUSED">Unused</option>
  </select>

  <select
    value={sort}
    onChange={(event) =>
      setSort(event.target.value as "NEWEST" | "OLDEST" | "LARGEST" | "SMALLEST")
    }
  >
    <option value="NEWEST">Newest first</option>
    <option value="OLDEST">Oldest first</option>
    <option value="LARGEST">Largest first</option>
    <option value="SMALLEST">Smallest first</option>
  </select>
</div>

      {loading ? (
        <p className="media-state">Loading images...</p>
      ) : images.length === 0 ? (
        <div className="media-empty">
          <h3>No images yet</h3>
          <p>Upload an image to get started.</p>
        </div>
      ) : (
       <div className="media-grid">
  {filteredImages.map((image) => (
            <article className="media-card" key={image.publicId}>
              <button
                type="button"
                className="media-image media-preview-trigger"
                onClick={() => setSelectedImage(image)}
                aria-label="Preview image"
              >
                <img src={image.imageUrl} alt="Portfolio asset" />
                <span>View image ↗</span>
              </button>

              <div className="media-card-info">
                <div className="media-card-details">
                  <strong>{image.format.toUpperCase()}</strong>
                  <span>{formatFileSize(image.bytes)}</span>
                </div>

                <p>
                  {image.width} × {image.height} px
                </p>

                <div
                  className={`media-usage ${
                    image.inUse ? "is-used" : "is-unused"
                  }`}
                >
                  {image.inUse
                    ? `In use: ${image.usedBy}`
                    : "Unused image"}
                </div>

                <div className="media-card-actions">
                  <button
                    type="button"
                    onClick={() => copyImageUrl(image.imageUrl)}
                  >
                    Copy URL
                  </button>

                  <button
                    type="button"
                    className="media-delete-button"
                    disabled={image.inUse || deleting === image.publicId}
                    onClick={() => handleDelete(image)}
                  >
                    {image.inUse
                      ? "In Use"
                      : deleting === image.publicId
                        ? "Deleting..."
                        : "Delete"}
                  </button>
                </div>
              </div>
            </article>
          ))}
          {filteredImages.length === 0 && (
  <p className="media-state">
    No images match your search.
  </p>
)}
        </div>
      )}

      {selectedImage && (
        <div
          className="media-modal-overlay"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="media-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="media-modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
            >
              ×
            </button>

            <div className="media-modal-image">
              <img
                src={selectedImage.imageUrl}
                alt="Full-size portfolio asset"
              />
            </div>

            <div className="media-modal-details">
              <span className="admin-eyebrow">IMAGE DETAILS</span>

              <h2>{selectedImage.format.toUpperCase()} Image</h2>

              <p>
                {selectedImage.width} × {selectedImage.height} px
              </p>

              <p>{formatFileSize(selectedImage.bytes)}</p>

              <p>Uploaded: {formatDate(selectedImage.createdAt)}</p>

              <p className="media-public-id">
                {selectedImage.publicId}
              </p>

              <div
                className={`media-usage ${
                  selectedImage.inUse ? "is-used" : "is-unused"
                }`}
              >
                {selectedImage.inUse
                  ? `Currently used by: ${selectedImage.usedBy}`
                  : "Not currently used by any project"}
              </div>

              <div className="media-modal-actions">
                <button
                  type="button"
                  onClick={() => copyImageUrl(selectedImage.imageUrl)}
                >
                  Copy Image URL
                </button>

                {!selectedImage.inUse && (
                  <button
                    type="button"
                    className="media-delete-button"
                    disabled={deleting === selectedImage.publicId}
                    onClick={() => handleDelete(selectedImage)}
                  >
                    {deleting === selectedImage.publicId
                      ? "Deleting..."
                      : "Delete Image"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default MediaLibrary;