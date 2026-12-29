
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { m } from "framer-motion";

import {
  getPublicProjects,
  type Project,
} from "../services/project.service";

import { ArrowRight, ExternalLink } from "../components/Icons";

import "../styles/project-case-study.css";

function ProjectCaseStudy() {
  const { slug } = useParams();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    let isMounted = true;

    async function loadProject() {
      setLoading(true);
      setError("");
      setProject(null);

      try {
        const projects = await getPublicProjects();

        const selectedProject = projects.find(
          (item) => item.slug === slug
        );

        if (isMounted) {
          setProject(selectedProject ?? null);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load project."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProject();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="case-study-not-found">
        <span>LOADING PROJECT</span>
        <h1>Preparing the experience...</h1>
      </main>
    );
  }

  if (error) {
    return (
      <main className="case-study-not-found">
        <span>PROJECT ERROR</span>
        <h1>Unable to load this project.</h1>
        <p>Please refresh the page and try again.</p>

        <Link to="/" className="case-study-back">
          <ArrowRight className="case-study-back-icon" />
          Back to portfolio
        </Link>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="case-study-not-found">
        <span>404 — PROJECT NOT FOUND</span>
        <h1>This project doesn't exist.</h1>

        <Link to="/" className="case-study-back">
          <ArrowRight className="case-study-back-icon" />
          Back to portfolio
        </Link>
      </main>
    );
  }

  // Project data
  const technologies = project.technologies ?? [];

  const features = (project.features ?? []).filter(
    (item): item is string =>
      typeof item === "string" && item.trim().length > 0
  );

  const process = (project.process ?? []).filter(
    (item): item is string =>
      typeof item === "string" && item.trim().length > 0
  );

  const gallery = (project.gallery ?? []).filter(
    (item): item is string =>
      typeof item === "string" && item.trim().length > 0
  );

  const role = project.role || "Developer";
  const year =
    project.year || new Date(project.createdAt).getFullYear();

  const overview =
    project.overview || project.content || project.description;

  const hasDevelopmentShowcase =
    project.developmentTitle ||
    project.developmentDescription ||
    project.developmentImageUrl;

  return (
    <main className="case-study-page">
      {/* HEADER */}
      <header className="case-study-header">
        <Link to="/" className="case-study-logo">
          EE<span>.</span>
        </Link>

        <Link to="/#projects" className="case-study-back">
          <ArrowRight className="case-study-back-icon" />
          Back to projects
        </Link>
      </header>

      {/* HERO */}
      <section className="case-study-hero">
        <m.div
          className="case-study-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="case-study-eyebrow">
            SELECTED PROJECT / {project.category}
          </span>

          <h1>
            {project.title}
            <span>.</span>
          </h1>

          <p>{project.description}</p>

          <div className="case-study-meta">
            <div>
              <span>ROLE</span>
              <strong>{role}</strong>
            </div>

            <div>
              <span>YEAR</span>
              <strong>{year}</strong>
            </div>

            <div>
              <span>TYPE</span>
              <strong>{project.category}</strong>
            </div>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-study-live-link"
            >
              Visit live project
              <ExternalLink />
            </a>
          )}
        </m.div>
      </section>

      {/* PROJECT COVER */}
      {project.imageUrl && (
        <section className="case-study-cover">
          <m.img
            src={project.imageUrl}
            alt={`${project.title} website preview`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />
        </section>
      )}

      {/* EDITORIAL CONTENT */}
      <section className="case-study-content">
        {/* OVERVIEW */}
        <div className="case-study-section">
          <span className="case-study-index">
            01 / OVERVIEW
          </span>

          <div>
            <h2>About the project</h2>
            <p>{overview}</p>
          </div>
        </div>

        {/* CHALLENGE */}
        {project.challenge && (
          <div className="case-study-section">
            <span className="case-study-index">
              02 / THE CHALLENGE
            </span>

            <div>
              <h2>The challenge</h2>
              <p>{project.challenge}</p>
            </div>
          </div>
        )}

        {/* SOLUTION */}
        {project.solution && (
          <div className="case-study-section">
            <span className="case-study-index">
              03 / THE SOLUTION
            </span>

            <div>
              <h2>The solution</h2>
              <p>{project.solution}</p>
            </div>
          </div>
        )}

        {/* FEATURES */}
        {features.length > 0 && (
          <section className="case-study-features">
            <span className="case-study-index">
              04 / KEY FEATURES
            </span>

            <h2>
              What makes it work<span>.</span>
            </h2>

            <div className="case-study-feature-grid">
              {features.map((feature, index) => (
                <article
                  className="case-study-feature"
                  key={`${feature}-${index}`}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{feature}</h3>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* DEVELOPMENT PROCESS */}
        {process.length > 0 && (
          <section className="case-study-process">
            <span className="case-study-index">
              05 / DEVELOPMENT PROCESS
            </span>

            <h2>
              From concept to execution<span>.</span>
            </h2>

            <div className="case-study-process-list">
                {process.map((step, index) => {
                  const separatorIndex = step.indexOf(" — ");

                  const stepTitle =
                    separatorIndex !== -1
                      ? step.slice(0, separatorIndex).trim()
                      : `Phase ${index + 1}`;

                  const stepDescription =
                    separatorIndex !== -1
                      ? step.slice(separatorIndex + 3).trim()
                      : step;

                  return (
                    <article key={`${step}-${index}`}>
                      <span>
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <h3>{stepTitle}</h3>
                        <p>{stepDescription}</p>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        )}

        {/* TECHNOLOGY */}
        <section className="case-study-tech">
          <span className="case-study-index">
            06 / TECHNOLOGY
          </span>

          <h2>
            Tools & technologies<span>.</span>
          </h2>

          <div className="case-study-tech-list">
            {technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </section>
      </section>

      {/* VISUAL GALLERY */}
      {gallery.length > 0 && (
        <section className="case-study-gallery">
          <div className="case-study-gallery-heading">
            <span className="case-study-index">
              07 / VISUAL SHOWCASE
            </span>

            <h2>
              A closer look<span>.</span>
            </h2>

            <p>
              Explore selected screens and visual elements
              from the {project.title} project.
            </p>
          </div>

          <div className="case-study-gallery-list">
            {gallery.map((imageUrl, index) => (
              <article
                className="case-study-gallery-item"
                key={`${imageUrl}-${index}`}
              >
                <div className="case-study-gallery-image">
                  <span className="case-study-gallery-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <img
                    src={imageUrl}
                    alt={`${project.title} gallery image ${index + 1}`}
                    loading="lazy"
                  />
                </div>

                <div className="case-study-gallery-caption">
                  <h3>
                    Project view {String(index + 1).padStart(2, "0")}
                  </h3>

                  <p>
                    A visual element from the {project.title} project.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* DEVELOPMENT SHOWCASE */}
      {hasDevelopmentShowcase && (
        <section className="case-study-development">
          <div className="case-study-development-content">
            <span className="case-study-index">
              08 / BEHIND THE SCENES
            </span>

            <h2>
              {project.developmentTitle || "Behind the development"}
              <span>.</span>
            </h2>

            {project.developmentDescription && (
              <p>{project.developmentDescription}</p>
            )}
          </div>

          {project.developmentImageUrl && (
            <div className="case-study-development-image">
              <img
                src={project.developmentImageUrl}
                alt={`${project.title} development showcase`}
                loading="lazy"
              />

              <span>
                DEVELOPMENT / {project.title.toUpperCase()}
              </span>
            </div>
          )}
        </section>
      )}

      {/* PROJECT LINKS */}
      <section className="case-study-content">
        <div className="case-study-section">
          <span className="case-study-index">
            09 / PROJECT LINKS
          </span>

          <div>
            <h2>Explore the project</h2>

            <div className="project-links">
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
        </div>
      </section>

      {/* FOOTER */}
      <footer className="case-study-footer">
        <div>
          <span>NEXT STEP</span>
          <h2>Have a project in mind?</h2>
        </div>

        <Link
          to="/#contact"
          className="case-study-contact-link"
        >
          Let's talk
          <ArrowRight />
        </Link>
      </footer>
    </main>
  );
}

export default ProjectCaseStudy;
