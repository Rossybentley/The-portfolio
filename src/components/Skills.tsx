import { m } from "framer-motion";
import { ExternalLink } from "./Icons";
import "../styles/skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Designing and developing responsive interfaces with a focus on usability, performance and detail.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vite",
      "Framer Motion",
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Building application logic, APIs and reliable systems that power digital products.",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "Prisma ORM",
      "JWT Authentication",
    ],
  },
  {
    number: "03",
    title: "Database & Infrastructure",
    description:
      "Managing application data, cloud services and deployment infrastructure.",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Neon",
      "Cloudinary",
      "Docker",
      "Vercel",
      "Netlify",
    ],
  },
  {
    number: "04",
    title: "Tools & Workflow",
    description:
      "Using modern development tools to build, test and maintain quality software.",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "npm",
      "Figma",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        {/* Heading */}
        <m.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-label">MY EXPERTISE</span>

            <h2 className="skills-title">
              The tools
              <br />
              <span>behind the work.</span>
            </h2>
          </div>

          <p className="skills-intro">
            A combination of design, development and engineering
            tools that help me turn business ideas into functional
            digital experiences.
          </p>
        </m.div>

        {/* Skill Categories */}
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <m.article
              className="skill-card"
              key={group.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
            >
              <div className="skill-card-top">
                <span>{group.number} / 04</span>

                <span
                  className="skill-card-icon"
                  aria-hidden="true"
                >
                  <ExternalLink size={19} />
                </span>
              </div>

              <h3>{group.title}</h3>

              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </m.article>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="skills-bottom">
          <span>BUILT ON CURIOSITY.</span>

          <span className="skills-bottom-line" />

          <span>DRIVEN BY EXECUTION.</span>
        </div>
      </div>
    </section>
  );
}

export default Skills;