import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const NAV_HEIGHT = 80; // must match navbar height

function App() {
  const [activeSection, setActiveSection] = useState("home");

  /* =========================
     SMOOTH SCROLL WITH OFFSET
  ========================= */
  const handleNavClick = (sectionId) => {
    const id = sectionId === "home" ? "hero" : sectionId;
    const section = document.getElementById(id);
    if (!section) return;

    const y =
      section.getBoundingClientRect().top +
      window.pageYOffset -
      NAV_HEIGHT;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });

    setActiveSection(sectionId);
  };

  /* =========================
     ACTIVE SECTION TRACKING
  ========================= */
  useEffect(() => {
    const sections = ["hero", "about", "services", "projects", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id === "hero" ? "home" : entry.target.id;
            setActiveSection(id);
          }
        });
      },
      {
        rootMargin: `-${NAV_HEIGHT + 10}px 0px -60% 0px`,
        threshold: 0.1,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Keep only one Footer here */}
      <Footer />
    </div>
  );
}

export default App;
