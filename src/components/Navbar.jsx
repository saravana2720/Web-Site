import React, { useState, useEffect } from "react";

const Navbar = ({ onNavClick, activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile main menu
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }, // Added Contact button
  ];

  // Scroll shadow effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
  }, [isMenuOpen]);

  const handleNavClick = (id) => {
    if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    onNavClick?.(id);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50
        bg-gray-950/90 backdrop-blur-md
        transition-shadow duration-300
        ${isScrolled ? "shadow-lg shadow-black/40" : ""}`}
      style={{ height: "80px" }}
    >
      <nav className="h-full max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-6">
        {/* LOGO */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded"
        >
          <img
            src="/assets/animations/IMG_9414.PNG"
            alt="Tri Minds Tech Logo"
            className="w-16 h-16 md:w-28 md:h-28 object-contain"
            draggable="false"
          />
        </button>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium transition-colors duration-300
                ${activeSection === item.id
                  ? "text-cyan-400"
                  : "text-gray-300 hover:text-white"}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* MOBILE ICON */}
        <div className="md:hidden">
          <button
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((p) => !p)}
            className="p-2 rounded-lg text-gray-300 hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* MOBILE MAIN MENU */}
        {isMenuOpen && (
          <div
            className="absolute top-[80px] left-0 right-0 bg-gray-900/95 backdrop-blur-xl z-40 shadow-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="flex flex-col p-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="px-4 py-3 text-gray-300 hover:bg-gray-800/50 hover:text-white rounded"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
