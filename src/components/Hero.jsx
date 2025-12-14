import React, { useState, useEffect } from "react";

export default function Hero() {
  const [fadeIn, setFadeIn] = useState(false);
  const [logo, setLogo] = useState(null);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  // Function to handle logo upload (for demonstration)
  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setLogo(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="home" className="pt-20 pb-12 md:pt-28 md:pb-20 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white overflow-hidden relative">
      {/* Background effects - Optimized for performance */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-80 h-80 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-7xl">
        {/* Logo Upload Feature - Hidden by default, can be enabled for admin */}
        <div className="fixed top-24 right-4 z-50 hidden">
          <label className="block p-3 bg-gray-900/80 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-cyan-500 cursor-pointer transition-all">
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
            <div className="flex items-center gap-2 text-sm">
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Upload Logo</span>
            </div>
          </label>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center min-h-[calc(100vh-100px)]">
          {/* Left: Content */}
          <div className={`flex flex-col items-center lg:items-start text-center lg:text-left transition-all duration-1000 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Logo Section */}
            <div className="relative mb-8">
              <div className="relative group mx-auto lg:mx-0">
                {/* Logo Container - Can display PNG or default */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/30 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 overflow-hidden">
                  {logo ? (
                    // Display uploaded PNG logo
                    <div className="w-full h-full flex items-center justify-center p-2">
                      <img 
                        src={logo} 
                        alt="Company Logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    // Default logo display
                    <div className="w-full h-full flex items-center justify-center">
                      {/* Option 1: Letter T (default) */}
                      <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent">
                        T
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Animated elements around logo */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full animate-pulse shadow-md"></div>
                <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse shadow-md delay-300"></div>
              </div>
              
              {/* Company name below logo */}
              <div className="mt-6">
                <div className="text-xs md:text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
                  Welcome to
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Trimind
                  </span>{" "}
                  <span className="text-white">Tech</span>
                </h1>
              </div>
            </div>

            {/* Tagline */}
            <div className="mb-8">
              <p className="text-base md:text-lg max-w-xl text-gray-300 leading-relaxed">
                We craft <span className="text-indigo-300 font-semibold">high-performance websites</span> and{" "}
                <span className="text-purple-300 font-semibold">AI-powered solutions</span> that help businesses innovate boldly.
              </p>
              <p className="mt-3 text-sm md:text-base max-w-xl text-gray-400">
                Scalable, reliable, and future-ready.
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a
                href="#projects"
                className="group px-6 py-3.5 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold shadow-xl hover:shadow-2xl hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 text-sm md:text-base"
              >
                <span>View Projects</span>
                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contact"
                className="group px-6 py-3.5 rounded-lg border border-white/20 bg-gradient-to-r from-white/5 to-white/10 hover:from-white/10 hover:to-white/20 hover:border-white/30 backdrop-blur-sm text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 text-sm md:text-base"
              >
                <span>Start Project</span>
                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <div className="text-xs text-gray-400 mb-3">Built with modern technologies:</div>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {["React", "Next.js", "Python", "AI/ML", "Tailwind", "Cloud", "Robotics"].map((tech, index) => (
                  <div 
                    key={index}
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/30 border border-white/10 text-xs md:text-sm text-gray-300 hover:text-white hover:border-indigo-500/30 transition-all duration-300 hover:scale-105"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Robot Animation Section */}
          <div className={`relative transition-all duration-1000 delay-300 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Animated background elements */}
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>

            {/* Main Robot Visualization Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-900/40 to-gray-800/20 border border-white/10 p-2 backdrop-blur-xl">
              {/* Card content */}
              <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-gray-900/60 to-gray-800/40 p-6 md:p-8">
                
                {/* Circuit board pattern background */}
                <div className="absolute inset-0 opacity-5">
                  {/* Horizontal lines */}
                  {[...Array(10)].map((_, i) => (
                    <div 
                      key={`h-${i}`}
                      className="absolute h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                      style={{
                        top: `${i * 10}%`,
                        left: "10%",
                        right: "10%",
                        animation: `circuit-pulse ${3 + i * 0.5}s infinite`
                      }}
                    />
                  ))}
                  {/* Vertical lines */}
                  {[...Array(10)].map((_, i) => (
                    <div 
                      key={`v-${i}`}
                      className="absolute w-px bg-gradient-to-b from-transparent via-purple-400 to-transparent"
                      style={{
                        left: `${i * 10}%`,
                        top: "10%",
                        bottom: "10%",
                        animation: `circuit-pulse ${2 + i * 0.5}s infinite`
                      }}
                    />
                  ))}
                </div>

                {/* Robot visualization */}
                <div className="relative h-48 md:h-60 flex items-center justify-center">
                  {/* Robot body */}
                  <div className="relative z-20">
                    {/* Robot head */}
                    <div className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full relative shadow-2xl">
                      {/* Robot face */}
                      <div className="absolute top-1/4 left-1/4 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center overflow-hidden animate-eye-pulse">
                        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white animate-eye-move"></div>
                      </div>
                      <div className="absolute top-1/4 right-1/4 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center overflow-hidden animate-eye-pulse delay-300">
                        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white animate-eye-move delay-500"></div>
                      </div>
                      
                      {/* Robot mouth/display */}
                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-16 h-3 md:w-20 md:h-4 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-cyan-400 animate-mouth-glow rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Robot neck */}
                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-6 h-6 md:w-8 md:h-8 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full"></div>
                    
                    {/* Robot shoulders */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-12 md:gap-16">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full"></div>
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full"></div>
                    </div>
                    
                    {/* Robot glow */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl opacity-30 animate-robot-glow"></div>
                  </div>
                  
                  {/* Floating gears */}
                  {[...Array(3)].map((_, i) => (
                    <div 
                      key={`gear-${i}`}
                      className="absolute w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center shadow-lg animate-gear-spin"
                      style={{
                        top: `${Math.sin(i * 1.2) * 40 + 30}%`,
                        left: `${Math.cos(i * 1.2) * 40 + 30}%`,
                        animationDelay: `${i * 0.5}s`,
                        animationDuration: `${8 + i * 2}s`
                      }}
                    >
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-gray-800 to-gray-950 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-gray-400"></div>
                      </div>
                      {/* Gear teeth */}
                      {[...Array(8)].map((_, toothIndex) => (
                        <div 
                          key={`tooth-${i}-${toothIndex}`}
                          className="absolute w-3 h-3 md:w-4 md:h-4 bg-gradient-to-br from-gray-600 to-gray-800 rounded-sm"
                          style={{
                            top: '50%',
                            left: '50%',
                            transform: `translate(-50%, -50%) rotate(${toothIndex * 45}deg) translateY(-18px)`
                          }}
                        />
                      ))}
                    </div>
                  ))}
                  
                  {/* Data streams */}
                  <div className="absolute inset-0 overflow-hidden">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={`data-${i}`}
                        className="absolute w-1 h-6 bg-gradient-to-b from-transparent via-cyan-400 to-transparent animate-data-stream"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: '-20px',
                          animationDelay: `${i * 0.5}s`,
                          animationDuration: `${2 + Math.random() * 2}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Label and description */}
                <div className="mt-6 text-center">
                  <h3 className="text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                    Artifical Intelligence
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">
                    Advanced AI-powered  systems
                  </p>
                  <div className="mt-3 flex justify-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                      <span className="text-xs text-gray-400">Neural Learning</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse delay-300"></div>
                      <span className="text-xs text-gray-400">Autonomous Systems</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-bounce shadow-lg"></div>
              <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce shadow-lg delay-500"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          70% {
            transform: scale(1.3);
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
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px rgba(0, 207, 255, 0.3); }
          50% { box-shadow: 0 0 30px rgba(0, 207, 255, 0.6); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
        
        /* Robot-specific animations */
        @keyframes eye-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        @keyframes eye-move {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(2px); }
        }
        
        @keyframes mouth-glow {
          0%, 100% { width: 100%; opacity: 0.7; }
          50% { width: 50%; opacity: 1; }
        }
        
        @keyframes robot-glow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        
        @keyframes gear-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes circuit-pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes data-stream {
          0% { transform: translateY(-20px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(120px); opacity: 0; }
        }
        
        .animate-ping-slow {
          animation: ping-slow 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 1.5s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .animate-eye-pulse {
          animation: eye-pulse 2s ease-in-out infinite;
        }
        
        .animate-eye-move {
          animation: eye-move 3s ease-in-out infinite;
        }
        
        .animate-mouth-glow {
          animation: mouth-glow 1.5s ease-in-out infinite;
        }
        
        .animate-robot-glow {
          animation: robot-glow 2s ease-in-out infinite;
        }
        
        .animate-gear-spin {
          animation: gear-spin linear infinite;
        }
        
        .animate-circuit-pulse {
          animation: circuit-pulse 2s ease-in-out infinite;
        }
        
        .animate-data-stream {
          animation: data-stream linear infinite;
        }
      `}</style>
    </section>
  );
}