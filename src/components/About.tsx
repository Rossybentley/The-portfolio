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
                I'm Emeka Egejuru, a developer who enjoys turning
                ideas into purposeful digital experiences.
              </p>

              <p>
                My work sits at the intersection of design and
                technology. I enjoy creating digital products
                that look considered, feel intuitive and work
                seamlessly across devices.
              </p>

              <p>
                Beyond the interface, I'm interested in how things
                work behind the scenes — from application
                architecture and APIs to databases and the systems
                that power modern web applications.
              </p>

              <p>
                Whether I'm building a business website, an
                e-commerce platform or a full-stack application,
                my focus remains the same: solving real problems
                through thoughtful design and reliable engineering.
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