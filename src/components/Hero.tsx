import { m } from "framer-motion";
import "../styles/hero.css";
import { ExternalLink } from "./Icons";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        {/* Top Information */}
        <m.div
          className="hero-topline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span>WEB DESIGNER & DEVELOPER</span>
          <span>LAGOS, NIGERIA</span>
        </m.div>

        <div className="hero-main">
          {/* Main Content */}
          <m.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <p className="hero-intro">
              Hello, I'm Emeka Egejuru.
            </p>

            <h1 className="hero-title">
              I BUILD
              <br />
              WEBSITES
              <br />
              <span>THAT MOVE.</span>
            </h1>

            <p className="hero-description">
              I design and develop thoughtful digital experiences
              and e-commerce platforms that help businesses
              establish their presence, connect with customers
              and grow.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                Explore my work
                <ExternalLink size={16} />
              </a>

              <a href="#contact" className="btn-secondary">
                Start a project
              </a>
            </div>

            <div className="hero-availability">
              <span className="availability-indicator" />
              Available for select projects
            </div>
          </m.div>

          {/* Right Side */}
          <m.div
            className="hero-side"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
           <div className="hero-photo-placeholder">
  <div className="hero-monogram hero-portrait">
   
<img
  src="/images/emeka-portrait.jpg"
  alt="Emeka Egejuru, Software Engineer"
  width={982}
  height={979}
  loading="eager"
  fetchPriority="high"
  decoding="async"
/>

  </div>

  <div className="photo-caption">
    THE DEVELOPER BEHIND THE WORK
  </div>

  <span className="hero-card-index">001</span>
</div>

            <div className="hero-side-info">
              <p>WHAT I DO</p>

              <span>Website Design</span>
              <span>Web Development</span>
              <span>E-commerce Solutions</span>
              <span>Digital Experiences</span>
            </div>
          </m.div>
        </div>

        {/* Bottom Information */}
        <m.div
          className="hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a href="#about" className="hero-scroll-link">
            SCROLL TO EXPLORE
          </a>

          <span className="hero-scroll-line" />

          <span>01 / 05</span>
        </m.div>
      </div>
    </section>
  );
}

export default Hero;