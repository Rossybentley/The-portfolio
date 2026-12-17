import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "../styles/navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const menuVariants = {
  closed: {
    opacity: 0,
    y: -15,
  },
  open: {
    opacity: 1,
    y: 0,
  },
};

const linkVariants = {
  closed: {
    opacity: 0,
    y: 18,
  },
  open: {
    opacity: 1,
    y: 0,
  },
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const shouldReduceMotion = useReducedMotion();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = "home";

      navLinks.forEach((link) => {
        const section = document.getElementById(link.href.slice(1));

        if (
          section &&
          window.scrollY >= section.offsetTop - 200
        ) {
          current = section.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Mobile menu behaviour
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
    >
      <div className="container navbar-container">

        {/* BRAND */}

        <a
          href="#home"
          className="navbar-brand"
          onClick={closeMenu}
          aria-label="Emeka Egejuru - Home"
        >
          <span className="brand-symbol">E.</span>

          <span className="brand-name">
            EMEKA EGEJURU
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}

        <nav
          className="navbar-links"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                activeSection === link.href.slice(1)
                  ? "active"
                  : ""
              }
              aria-current={
                activeSection === link.href.slice(1)
                  ? "location"
                  : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}

        <a
          href="#contact"
          className="navbar-cta"
        >
          Let's talk
          <span aria-hidden="true">↗</span>
        </a>

        {/* MOBILE TOGGLE */}

        <button
          type="button"
          className={`navbar-toggle ${
            menuOpen ? "is-open" : ""
          }`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
        </button>

      </div>

      {/* MOBILE NAVIGATION */}

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobile navigation"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          >
            <div className="mobile-menu-inner">

              <span className="mobile-menu-label">
                NAVIGATION
              </span>

              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  variants={linkVariants}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          delay: index * 0.065,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className={
                    activeSection === link.href.slice(1)
                      ? "mobile-link active"
                      : "mobile-link"
                  }
                >
                  <span className="mobile-link-number">
                    0{index + 1}
                  </span>

                  <span className="mobile-link-text">
                    {link.label}
                  </span>

                  <span
                    className="mobile-link-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </motion.a>
              ))}

              {/* MENU FOOTER */}

              <div className="mobile-menu-footer">
                <span>EMEKA EGEJURU</span>
                <span>LAGOS, NIGERIA</span>
              </div>

            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}

export default Navbar;