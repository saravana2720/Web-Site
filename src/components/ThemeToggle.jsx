import React, { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle({ theme, setTheme }) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [displayTheme, setDisplayTheme] = useState(theme);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setDisplayTheme(theme);
  }, [theme]);

  const handleThemeToggle = () => {
    if (isAnimating) return;

    const newTheme = theme === "light" ? "dark" : "light";

    setIsAnimating(true);
    setDisplayTheme(newTheme);

    setTimeout(() => {
      setTheme(newTheme);
    }, 220);

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  if (!mounted) {
    return (
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gray-800/30 border border-white/10 backdrop-blur-sm animate-pulse" />
    );
  }

  return (
    <button
      onClick={handleThemeToggle}
      disabled={isAnimating}
      aria-label="Toggle theme"
      className={`
        relative flex items-center justify-center
        w-12 h-12 sm:w-14 sm:h-14 rounded-full
        bg-gradient-to-br from-gray-800/40 to-gray-900/40
        backdrop-blur-md border border-white/10
        shadow-2xl overflow-hidden
        transition-transform duration-300 ease-out
        ${isAnimating ? "scale-95" : "hover:scale-110"}
        disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-cyan-400/40
        group
      `}
    >
      {/* glow */}
      <div className="absolute inset-0 rounded-full bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* spinning neon border */}
      {isAnimating && (
        <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 animate-spin-slow" />
      )}

      {/* SUN (LIGHT MODE) */}
      <div
        className={`relative z-10 transition-all duration-500 ease-out
          ${displayTheme === "light"
            ? "opacity-100 scale-100 rotate-0"
            : "opacity-0 scale-0 -rotate-180"}`}
      >
        <FaSun className="text-xl sm:text-2xl text-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.9)]" />
      </div>

      {/* MOON (DARK MODE) */}
      <div
        className={`absolute z-10 transition-all duration-500 ease-out
          ${displayTheme === "dark"
            ? "opacity-100 scale-100 rotate-0"
            : "opacity-0 scale-0 rotate-180"}`}
      >
        <FaMoon className="text-xl sm:text-2xl text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
      </div>

      {/* click ripple */}
      {isAnimating && (
        <span className="absolute inset-0 rounded-full bg-white/10 animate-theme-click" />
      )}
    </button>
  );
}
