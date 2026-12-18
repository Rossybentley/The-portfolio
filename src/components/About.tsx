import { m } from "framer-motion";
import { ExternalLink } from "./Icons";
import "../styles/about.css";

const highlights = [
  {
    number: "01",
    title: "Thoughtful Design",
    text: "Creating clean, intuitive interfaces that make digital experiences feel effortless.",
  },
  {
    number: "02",
    title: "Modern Development",
    text: "Building responsive, performant websites with reliable frontend and backend architecture.",
  },
  {
    number: "03",
    title: "Business Focus",
    text: "Developing practical digital solutions that help businesses connect with customers and grow.",
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        {/* Section Heading */}
        <m.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">A LITTLE ABOUT ME</span>

          <h2 className="about-title">
            I believe good
            <br />
            <span>technology starts</span>
            <br />
            with people.
          </h2>
        </m.div>

        {/* Main Content */}
        <div className="about-layout">
          <m.div
            className="about-main"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="about-lead">
              I'm Emeka Egejuru, a web designer and developer
              passionate about turning ideas into meaningful
              digital experiences.
            </p>

            <p>
              I work across design and development, creating
              modern websites that combine thoughtful visual
              experiences with functional, reliable technology.
            </p>

            <p>
              My approach goes beyond writing code. I take time
              to understand the people, problems and goals behind
              every project, so the final product serves a real
              purpose.
            </p>

            <p>
              From business websites to e-commerce platforms,
              I enjoy building digital experiences that help
              businesses establish their presence, reach their
              audience and create better customer experiences.
            </p>

            <div className="about-signature">
              <span>EMEKA EGEJURU</span>
              <span>WEB DESIGNER & DEVELOPER</span>
            </div>
          </m.div>

          {/* Highlights */}
          <m.div
            className="about-highlights"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="about-highlights-heading">
              <span>WHAT DEFINES MY WORK</span>
              <span>01 — 03</span>
            </div>

            {highlights.map((item) => (
              <div
                className="about-highlight"
                key={item.number}
              >
                <span className="about-highlight-number">
                  {item.number}
                </span>

                <div className="about-highlight-content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

                <span
                  className="about-highlight-arrow"
                  aria-hidden="true"
                >
                  <ExternalLink size={19} />
                </span>
              </div>
            ))}

            <div className="about-location">
              <span className="about-location-dot" />
              <span>BASED IN LAGOS, NIGERIA</span>
            </div>
          </m.div>
        </div>

        {/* Bottom Statement */}
        <div className="about-bottom">
          <span>THOUGHTFUL BY DESIGN.</span>
          <span className="about-bottom-line" />
          <span>INTENTIONAL IN EXECUTION.</span>
        </div>
      </div>
    </section>
  );
}

export default About;