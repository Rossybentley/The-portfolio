import { m } from "framer-motion";
import { ExternalLink } from "./Icons";
import { projects } from "../data/projects";
import "../styles/projects.css";

function Projects() {
  const projectCount = String(projects.length).padStart(2, "0");

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        {/* Heading */}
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

        {/* Projects */}
        <div className="projects-list">
          {projects.map((project, index) => {
            const isFeatured = index === 0;

            return (
              <m.article
                className={`project-item ${
                  isFeatured ? "project-item-featured" : ""
                }`}
                key={project.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                }}
              >
                {/* Project Image */}
                <div className="project-preview">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading={isFeatured ? "eager" : "lazy"}
                      fetchPriority={isFeatured ? "high" : "auto"}
                      decoding="async"
                      width="1200"
                      height="800"
                    />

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

                {/* Project Information */}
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
                    {project.tech.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live project
                      <ExternalLink size={14} />
                    </a>

                    {project.github && (
                      <a
                        href={project.github}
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

        {/* Footer */}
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