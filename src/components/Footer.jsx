import React, { useEffect, useRef, useState } from "react";

export default function Footer() {
  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [showTop, setShowTop] = useState(false);

  /* Reveal footer */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );

    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  /* Scroll-to-top visibility */
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* <footer
        ref={footerRef}
        className={`relative mt-12 py-6 border-t border-white/10
        transition-all duration-700 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div className="container mx-auto px-4 text-center">
          <span className="relative inline-block text-gray-400 hover:text-white transition-colors duration-300 group">
            © {new Date().getFullYear()} Trimind Tech.
            <span className="absolute left-0 -bottom-1 h-px w-full bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </span>
        </div>
      </footer> */}

      {/* Scroll To Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40
        w-11 h-11 rounded-full
        bg-gradient-to-br from-cyan-500/90 to-blue-500/90
        shadow-lg shadow-cyan-500/20
        flex items-center justify-center
        transition-all duration-500 ease-out
        ${
          showTop
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-6 scale-90 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
