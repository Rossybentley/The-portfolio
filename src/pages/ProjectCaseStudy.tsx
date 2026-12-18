import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { m } from "framer-motion";

import { projects } from "../data/projects";
import { ArrowRight, ExternalLink } from "../components/Icons";

import "../styles/project-case-study.css";

function ProjectCaseStudy() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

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
            SELECTED PROJECT / {project.category ?? "DEVELOPMENT"}
          </span>

          <h1>
            {project.title}
            <span>.</span>
          </h1>

          <p>{project.description}</p>

          <div className="case-study-meta">
            <div>
              <span>ROLE</span>
              <strong>{project.role ?? "Developer"}</strong>
            </div>

            <div>
              <span>YEAR</span>
              <strong>{project.year ?? "2026"}</strong>
            </div>

            <div>
              <span>TYPE</span>
              <strong>{project.category ?? "Web Development"}</strong>
            </div>
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="case-study-live-link"
          >
            Visit live project
            <ExternalLink />
          </a>
        </m.div>
      </section>

      {/* PROJECT COVER */}
      <section className="case-study-cover">
        <m.img
          src={project.image}
          alt={`${project.title} website preview`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>

      {/* PROJECT SCREENSHOT GALLERY */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="case-study-gallery">
          <div className="case-study-gallery-heading">
            <span className="case-study-index">
              VISUAL SHOWCASE / {String(project.gallery.length).padStart(2, "0")}
            </span>

            <h2>
              The experience<span>.</span>
            </h2>

            <p>
              A closer look at the interfaces and experiences
              built for {project.title}.
            </p>
          </div>

          <div className="case-study-gallery-list">
            {project.gallery.map((item, index) => (
              <m.article
                className="case-study-gallery-item"
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
              >
                <div className="case-study-gallery-image">
                  <img
                    src={item.image}
                    alt={`${project.title} — ${item.title}`}
                    loading="lazy"
                  />

                  <span className="case-study-gallery-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="case-study-gallery-caption">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </m.article>
            ))}
          </div>
        </section>
      )}

      {/* BEHIND THE SCENES DEVELOPMENT */}
      {project.development && (
        <section className="case-study-development">
          <div className="case-study-development-content">
            <span className="case-study-index">
              BEHIND THE BUILD / THE PROCESS
            </span>

            <h2>{project.development.title}</h2>

            <p>{project.development.description}</p>
          </div>

          <m.div
            className="case-study-development-image"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={project.development.image}
              alt={`${project.title} development workspace`}
              loading="lazy"
            />

            <span>THE MAKING OF {project.title.toUpperCase()}</span>
          </m.div>
        </section>
      )}

      {/* PROJECT CONTENT */}
      <section className="case-study-content">
        {/* OVERVIEW */}
        <div className="case-study-section">
          <span className="case-study-index">01 / OVERVIEW</span>

          <div>
            <h2>About the project</h2>
            <p>{project.overview ?? project.description}</p>
          </div>
        </div>

        {/* CHALLENGE */}
        <div className="case-study-section">
          <span className="case-study-index">02 / THE CHALLENGE</span>

          <div>
            <h2>The problem</h2>
            <p>
              {project.challenge ??
                "Creating a polished and functional digital experience."}
            </p>
          </div>
        </div>

        {/* SOLUTION */}
        <div className="case-study-section">
          <span className="case-study-index">03 / THE SOLUTION</span>

          <div>
            <h2>My approach</h2>
            <p>
              {project.solution ??
                "A considered approach to design and development."}
            </p>
          </div>
        </div>

        {/* FEATURES */}
        {project.features && project.features.length > 0 && (
          <section className="case-study-features">
            <span className="case-study-index">04 / FEATURES</span>

            <h2>
              What I built<span>.</span>
            </h2>

            <div className="case-study-feature-grid">
              {project.features.map((feature, index) => (
                <article
                  className="case-study-feature"
                  key={feature.title}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* DEVELOPMENT PROCESS */}
        {project.process && project.process.length > 0 && (
          <section className="case-study-process">
            <span className="case-study-index">05 / DEVELOPMENT</span>

            <h2>
              Behind the build<span>.</span>
            </h2>

            <div className="case-study-process-list">
              {project.process.map((step, index) => (
                <article key={step.title}>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* TECHNOLOGY */}
        <section className="case-study-tech">
          <span className="case-study-index">06 / TECHNOLOGY</span>

          <h2>
            Tools & technologies<span>.</span>
          </h2>

          <div className="case-study-tech-list">
            {project.tech.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>
      </section>

      {/* FOOTER */}
      <footer className="case-study-footer">
        <div>
          <span>NEXT STEP</span>
          <h2>Have a project in mind?</h2>
        </div>

        <Link to="/#contact" className="case-study-contact-link">
          Let's talk
          <ArrowRight />
        </Link>
      </footer>
    </main>
  );
}

export default ProjectCaseStudy;