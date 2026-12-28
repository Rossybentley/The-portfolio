
import { useEffect, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { LazyMotion, domAnimation } from "framer-motion";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/Background";
import ScrollProgress from "./components/ScrollProgress";
import MediaLibrary from "./pages/MediaLibrary";
import Expertise from "./components/Expertise";

// Lazy-loaded admin components
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const ProjectsManagement = lazy(
  () => import("./pages/ProjectsManagement")
);
const ProjectCaseStudy = lazy(
  () => import("./pages/ProjectCaseStudy")
);
const AddProject = lazy(() => import("./pages/AddProject"));
const EditProject = lazy(() => import("./pages/EditProject"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminSettings = lazy(() => import("./pages/AdminSettings"));

function PortfolioHome() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="portfolio-shell">
      <ScrollProgress />
      <Background />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function LoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0b0b0b",
        color: "#c5f467",
        fontSize: "14px",
      }}
    >
      Loading...
    </div>
  );
}

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Public portfolio */}
          <Route path="/" element={<PortfolioHome />} />

          {/* Project case studies */}
          <Route
            path="/projects/:slug"
            element={<ProjectCaseStudy />}
          />

          {/* Admin login */}
          <Route path="/admin" element={<AdminLogin />} />

          {/* Protected admin dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="projects" element={<ProjectsManagement />} />
            <Route path="projects/new" element={<AddProject />} />
            <Route path="projects/edit/:id" element={<EditProject />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </Suspense>
    </LazyMotion>
  );
}

export default App;
