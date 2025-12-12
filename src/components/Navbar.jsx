import React, { useState, useEffect } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close mobile menu when clicking outside or on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    const handleClickOutside = (e) => {
      if (open && !e.target.closest("nav")) {
        setOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("click", handleClickOutside);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [open]);

  return (
    <nav 
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-300
        ${scrolled 
          ? "bg-gray-900/95 backdrop-blur-md border-b border-white/10 py-2" 
          : "bg-gray-900/80 backdrop-blur-md border-b border-white/10 py-3"
        }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home" 
          className="text-2xl font-bold text-indigo-500 hover:text-indigo-400 transition-colors"
          aria-label="Trimind Home"
        >
          Trimind
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <a 
            href="#home" 
            className="px-4 py-2.5 rounded-lg text-white font-medium 
                       border border-white/30 hover:border-indigo-400
                       hover:text-indigo-400 transition-all duration-300"
          >
            Home
          </a>
          <a 
            href="#about" 
            className="px-4 py-2.5 rounded-lg text-white font-medium 
                       border border-white/30 hover:border-indigo-400
                       hover:text-indigo-400 transition-all duration-300"
          >
            About Us
          </a>
          <a 
            href="#services" 
            className="px-4 py-2.5 rounded-lg text-white font-medium 
                       border border-white/30 hover:border-indigo-400
                       hover:text-indigo-400 transition-all duration-300"
          >
            Services
          </a>
          <a 
            href="#projects" 
            className="px-4 py-2.5 rounded-lg text-white font-medium 
                       border border-white/30 hover:border-indigo-400
                       hover:text-indigo-400 transition-all duration-300"
          >
            Projects
          </a>

          {/* Contact Button */}
          <a
            href="#contact"
            className="px-4 py-2.5 rounded-lg text-white font-medium 
                       border border-white/30 hover:border-indigo-400
                       hover:text-indigo-400 transition-all duration-300"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl text-gray-200 hover:text-indigo-400 transition-colors p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden absolute top-full left-0 w-full bg-gray-900/95 backdrop-blur-lg
                    border-t border-white/10 px-6 py-6 transition-all duration-300 ease-in-out
                    ${open 
                      ? "opacity-100 translate-y-0 visible" 
                      : "opacity-0 -translate-y-4 invisible"
                    }`}
        role="menu"
        aria-hidden={!open}
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="block w-full py-3.5 mb-2 text-lg rounded-lg border border-white/30 
                     text-white font-medium text-center hover:border-indigo-400
                     hover:text-indigo-400 transition-all duration-300"
          role="menuitem"
        >
          Home
        </a>

        <a
          href="#about"
          onClick={() => setOpen(false)}
          className="block w-full py-3.5 mb-2 text-lg rounded-lg border border-white/30 
                     text-white font-medium text-center hover:border-indigo-400
                     hover:text-indigo-400 transition-all duration-300"
          role="menuitem"
        >
          About Us
        </a>

        <a
          href="#services"
          onClick={() => setOpen(false)}
          className="block w-full py-3.5 mb-2 text-lg rounded-lg border border-white/30 
                     text-white font-medium text-center hover:border-indigo-400
                     hover:text-indigo-400 transition-all duration-300"
          role="menuitem"
        >
          Services
        </a>

        <a
          href="#projects"
          onClick={() => setOpen(false)}
          className="block w-full py-3.5 mb-2 text-lg rounded-lg border border-white/30 
                     text-white font-medium text-center hover:border-indigo-400
                     hover:text-indigo-400 transition-all duration-300"
          role="menuitem"
        >
          Projects
        </a>

        {/* Mobile Contact Button */}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="block w-full py-3.5 mt-2 text-lg rounded-lg border border-white/30 
                     text-white font-medium text-center hover:border-indigo-400
                     hover:text-indigo-400 transition-all duration-300"
          role="menuitem"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}