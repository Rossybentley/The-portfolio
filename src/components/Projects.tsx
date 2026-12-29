
import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { ExternalLink } from "./Icons";
import {
  getPublicProjects,
  type Project,
} from "../services/project.service";
import "../styles/projects.css";

// Optimize Cloudinary images without changing stored database URLs.
function getOptimizedImageUrl(url: string, width: number) {
  if (!url.includes("res.cloudinary.com")) {
    return url;
  }

  return url.replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto,w_${width},c_limit/`
  );
}

function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        const data = await getPublicProjects();

        if (isMounted) {
          setProjects(data);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load projects."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <m.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-label">
              SELECTED WORK — 01/{projectCount}
            </span>

            <h2 className="projects-title">
              Selected
              <br />
              <span>projects.</span>
            </h2>
          </div>

          <p className="projects-intro">
            A collection of digital experiences and products
            built through thoughtful design, modern development
            and practical problem-solving.
          </p>
        </m.div>

        {loading && (
          <p className="projects-status">Loading projects...</p>
        )}

        {!loading && error && (
          <p className="projects-status" role="alert">
            Projects couldn't be loaded. Please try again later.
          </p>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="projects-status">
            New projects are coming soon.
          </p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="projects-list">
            {projects.map((project, index) => {
              const isFeatured = index === 0;

              return (
                <m.article
                  className={`project-item ${
                    isFeatured ? "project-item-featured" : ""
                  }`}
                  key={project.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                  }}
                >
                  <div className="project-preview">
                    <a
                      href={`/projects/${project.slug}`}
                      aria-label={`View ${project.title} case study`}
                    >
                      {project.imageUrl && (
                       
<img
  src={getOptimizedImageUrl(project.imageUrl, 900)}
  srcSet={`
    ${getOptimizedImageUrl(project.imageUrl, 480)} 480w,
    ${getOptimizedImageUrl(project.imageUrl, 768)} 768w,
    ${getOptimizedImageUrl(project.imageUrl, 1200)} 1200w
  `}
  sizes="(max-width: 768px) 100vw, 60vw"
  alt={`${project.title} project preview`}
  loading={isFeatured ? "eager" : "lazy"}
  fetchPriority={isFeatured ? "high" : "auto"}
  decoding="async"
  width="1200"
  height="800"
/>

                      )}

                      <div className="project-preview-overlay">
                        <span>VIEW PROJECT</span>
                        <span aria-hidden="true">
                          <ExternalLink size={20} />
                        </span>
                      </div>
                    </a>

                    <span className="project-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="project-details">
                    <div className="project-details-top">
                      <span className="project-category">
                        PROJECT / {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className="project-arrow"
                        aria-hidden="true"
                      >
                        <ExternalLink size={19} />
                      </span>
                    </div>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="project-technologies">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a href={`/projects/${project.slug}`}>
                        View case study
                        <ExternalLink size={14} />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live website
                          <ExternalLink size={14} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Source code
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>
        )}

        <div className="projects-footer">
          <span>THOUGHTFULLY DESIGNED.</span>
          <span className="projects-footer-line" />
          <span>BUILT WITH PURPOSE.</span>
        </div>
      </div>
    </section>
  );
}

export default Projects;
