import React, { useState, useEffect } from "react";

export default function Hero() {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setFadeIn(true);
  }, []);

  // Logo configuration - set to true when you have a logo
  const useLogoImage = false; // Change to true when you have a logo image
  const logoPath = "/logo.png"; // Path to your logo image

  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white overflow-hidden relative">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: Content */}
          <div className={`flex flex-col items-center lg:items-start text-center lg:text-left transition-all duration-1000 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Logo Section - Flexible for image or text */}
            <div className="relative mb-10">
              {useLogoImage ? (
                // Image Logo Option
                <div className="relative group">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10 p-3 backdrop-blur-sm">
                    <img
                      src={logoPath}
                      alt="Trimind Tech Logo"
                      className="w-full h-full object-contain rounded-2xl"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full animate-pulse shadow-lg"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse shadow-lg delay-300"></div>
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                </div>
              ) : (
                // Text Logo Option (Current)
                <div className="relative group">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/30 rotate-3">
                    <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent">
                      T
                    </span>
                  </div>
                  {/* Animated elements */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full animate-pulse shadow-lg"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse shadow-lg delay-300"></div>
                  {/* Floating particles */}
                  <div className="absolute -top-4 -right-4 w-3 h-3 bg-cyan-300 rounded-full animate-bounce"></div>
                  <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-pink-300 rounded-full animate-bounce delay-500"></div>
                </div>
              )}
              
              {/* Company name below logo */}
              <div className="mt-6">
                <div className="text-xs md:text-sm font-medium text-gray-400 uppercase tracking-wider mb-1">
                  Welcome to
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Trimind
                  </span>{" "}
                  <span className="text-white">Tech</span>
                </h1>
              </div>
            </div>

            {/* Tagline */}
            <div className="mb-8">
              <p className="text-lg md:text-xl max-w-xl text-gray-300 leading-relaxed">
                We craft <span className="text-indigo-300 font-semibold">high-performance websites</span> and{" "}
                <span className="text-purple-300 font-semibold">AI-powered solutions</span> that help businesses innovate boldly.
              </p>
              <p className="mt-3 text-base md:text-lg max-w-xl text-gray-400">
                Scalable, reliable, and future-ready.
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a
                href="#projects"
                className="group px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold shadow-2xl hover:shadow-3xl hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <span>View Projects</span>
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="group px-8 py-4 rounded-xl border border-white/20 bg-gradient-to-r from-white/5 to-white/10 hover:from-white/10 hover:to-white/20 hover:border-white/30 backdrop-blur-sm text-white font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <span>Hire Us</span>
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* Tech Stack - Moved up to fill the space */}
            <div className="mt-8">
              <div className="text-sm text-gray-400 mb-3">Built with modern technologies:</div>
              <div className="flex flex-wrap gap-3">
                {["React", "Next.js", "Python", "AI/ML", "Tailwind", "Cloud"].map((tech, index) => (
                  <div 
                    key={index}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/30 border border-white/10 text-sm text-gray-300 hover:text-white hover:border-indigo-500/30 transition-all duration-300 hover:scale-105"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: AI Animation Section */}
          <div className={`relative transition-all duration-1000 delay-300 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Animated background elements */}
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

            {/* Main AI Visualization Card */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900/40 to-gray-800/20 border border-white/10 p-2 backdrop-blur-xl">
              {/* Card glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/5 to-transparent opacity-50"></div>
              
              {/* Card content */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900/60 to-gray-800/40 p-8 md:p-10">
                
                {/* Neural network lines */}
                <div className="absolute inset-0 opacity-10">
                  {[...Array(15)].map((_, i) => (
                    <div 
                      key={i}
                      className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        width: `${Math.random() * 100 + 30}%`,
                        transform: `rotate(${Math.random() * 360}deg)`,
                        animation: `pulse ${2 + Math.random() * 3}s infinite`
                      }}
                    />
                  ))}
                </div>

                {/* AI Brain visualization */}
                <div className="relative h-64 md:h-80 flex items-center justify-center">
                  {/* Outer ring */}
                  <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-cyan-500/20 animate-spin-slow"></div>
                  
                  {/* Floating nodes */}
                  {[...Array(12)].map((_, i) => (
                    <div 
                      key={i}
                      className="absolute w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg animate-float"
                      style={{
                        top: `${Math.sin(i * 0.5) * 35 + 50}%`,
                        left: `${Math.cos(i * 0.5) * 35 + 50}%`,
                        animationDelay: `${i * 0.2}s`,
                        animationDuration: `${4 + i * 0.3}s`
                      }}
                    >
                      <div className="w-4 h-4 rounded-full bg-white"></div>
                    </div>
                  ))}
                  
                  {/* Central AI core */}
                  <div className="relative z-20">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 flex items-center justify-center shadow-2xl animate-pulse-glow">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                        <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-white/30 animate-ping-slow"></div>
                      </div>
                    </div>
                    {/* Core glow */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/30 to-purple-500/30 blur-xl opacity-50 animate-pulse-slow"></div>
                  </div>
                </div>
                
                {/* Label and description */}
                <div className="mt-8 text-center">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                    AI Innovation Hub
                  </h3>
                  <p className="mt-2 text-gray-400">
                    Real-time neural network simulation
                  </p>
                  <div className="mt-4 flex justify-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                      <span className="text-sm text-gray-400">Active Learning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse delay-300"></div>
                      <span className="text-sm text-gray-400">Real-time Processing</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-bounce shadow-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce shadow-xl delay-500"></div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Custom animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          70% {
            transform: scale(1.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 0;
          }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 207, 255, 0.3); }
          50% { box-shadow: 0 0 40px rgba(0, 207, 255, 0.6); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        
        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}