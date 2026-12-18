import { m } from "framer-motion";
import {
  Github,
  LinkedIn,
  Twitter,
  ExternalLink,
  ArrowRight,
} from "./Icons";
import "../styles/footer.css";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/Rossybentley",
    label: "GitHub",
  },
  {
    icon: LinkedIn,
    href: "https://www.linkedin.com/in/egejuru-emeka-9b048a231",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://x.com/delta21cc",
    label: "X",
  },
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Main CTA */}
        <m.div
          className="footer-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="footer-eyebrow">
            HAVE SOMETHING IN MIND?
          </span>

          <h2>
            Let's create
            <br />
            something <span>worthwhile.</span>
          </h2>

          <a href="#contact" className="footer-cta-link">
            Start a conversation
            <ExternalLink size={17} />
          </a>
        </m.div>

        {/* Footer Main */}
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-mark">E</span>
              <span>EMEKA EGEJURU</span>
            </a>

            <p>
              Designing and developing digital experiences
              that help ideas move forward.
            </p>

            <div className="footer-location">
              <span className="footer-location-dot" />
              LAGOS, NIGERIA
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-navigation">
            <span className="footer-column-label">
              EXPLORE
            </span>

            <nav>
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                  <ExternalLink size={14} />
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <span className="footer-column-label">
              ELSEWHERE
            </span>

            <div className="footer-social-links">
              {socialLinks.map((link) => (
                <m.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                  }}
                >
                  <link.icon size={18} />

                  <span>{link.label}</span>

                  <span className="social-arrow" aria-hidden="true">
                    <ExternalLink size={14} />
                  </span>
                </m.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <span>
            © {year} EMEKA EGEJURU. ALL RIGHTS RESERVED.
          </span>

          <a href="#home" className="footer-back-top">
            BACK TO TOP
            <ArrowRight
              size={16}
              className="footer-back-top-icon"
            />
          </a>

          <span>
            DESIGNED & DEVELOPED WITH PURPOSE.
          </span>
        </div>
      </div>
    </footer>
  );
}