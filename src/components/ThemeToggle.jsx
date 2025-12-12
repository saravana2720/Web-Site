import React, { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle({ theme, setTheme }) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleThemeToggle = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newTheme = theme === "light" ? "dark" : "light";
    
    // Add animation delay
    setTimeout(() => {
      setTheme(newTheme);
      setIsAnimating(false);
    }, 300);
  };

  // Don't render anything during SSR to avoid hydration mismatch
  if (!isMounted) {
    return (
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-800/20 to-gray-900/20 border border-white/10 backdrop-blur-sm animate-pulse"></div>
    );
  }

  return (
    <button
      onClick={handleThemeToggle}
      disabled={isAnimating}
      className={`relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-2xl
                 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm
                 border border-white/10 hover:border-cyan-500/30
                 transition-all duration-500 ease-out
                 ${isAnimating ? 'scale-95' : 'hover:scale-110'}
                 group overflow-hidden`}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {/* Background glow effect */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isAnimating ? 'animate-pulse' : ''}`}></div>
      
      {/* Animated border */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-30 transition-opacity duration-500 ${isAnimating ? 'animate-spin opacity-30' : ''}`}></div>
      
      {/* Dark mode icon and animation */}
      <div className={`relative z-10 transition-all duration-500 ease-out
        ${theme === "dark" ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 -rotate-180"}`}>
        <FaSun className="text-2xl sm:text-xl text-yellow-400 drop-shadow-lg" />
      </div>
      
      {/* Light mode icon and animation */}
      <div className={`absolute z-10 transition-all duration-500 ease-out
        ${theme === "light" ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-180"}`}>
        <FaMoon className="text-2xl sm:text-xl text-cyan-400 drop-shadow-lg" />
      </div>
      
      {/* Pulsing circles for animation effect */}
      {isAnimating && (
        <>
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-2 border-blue-500/20 animate-ping" style={{ animationDelay: '150ms' }}></div>
        </>
      )}
      
      {/* Tooltip text (hidden on mobile, shown on hover for desktop) */}
      <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <span className="whitespace-nowrap px-2 py-1 text-xs rounded bg-gray-900/90 backdrop-blur-sm border border-white/10 text-white">
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </span>
      </div>
      
      {/* Click effect overlay */}
      <div className={`absolute inset-0 rounded-full bg-white opacity-0 ${isAnimating ? 'animate-theme-click' : ''}`}></div>
    </button>
  );
}

// Add custom animation to your global CSS or Tailwind config
// In your global CSS file:
// @keyframes theme-click {
//   0% { opacity: 0.2; transform: scale(0); }
//   50% { opacity: 0.1; transform: scale(1); }
//   100% { opacity: 0; transform: scale(1); }
// }
// .animate-theme-click {
//   animation: theme-click 0.5s ease-out;
// }