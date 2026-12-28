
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

  const technologies = project.technologies ?? [];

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
              <strong>Developer</strong>
            </div>

            <div>
              <span>YEAR</span>
              <strong>
                {new Date(project.createdAt).getFullYear()}
              </strong>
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

      {/* PROJECT CONTENT */}
      <section className="case-study-content">
        {/* OVERVIEW */}
        <div className="case-study-section">
          <span className="case-study-index">01 / OVERVIEW</span>

          <div>
            <h2>About the project</h2>
            <p>
              {project.content || project.description}
            </p>
          </div>
        </div>

        {/* PROJECT CATEGORY */}
        <div className="case-study-section">
          <span className="case-study-index">02 / CATEGORY</span>

          <div>
            <h2>Project type</h2>
            <p>
              This project is categorised as {project.category.toLowerCase()} development.
            </p>
          </div>
        </div>

        {/* TECHNOLOGY */}
        <section className="case-study-tech">
          <span className="case-study-index">
            03 / TECHNOLOGY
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

      {/* PROJECT LINKS */}
      <section className="case-study-content">
        <div className="case-study-section">
          <span className="case-study-index">
            04 / PROJECT LINKS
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
