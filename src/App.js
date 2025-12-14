import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Projects Component with Tailwind CSS
const Projects = () => {
  const [filter, setFilter] = useState("all");

  const sampleProjects = [
    { 
      id: 1, 
      title: "Sign Language Classifier", 
      tags: ["cv", "tensorflow"], 
      short: "28x28 model demo", 
      link: "#",
      description: "Real-time sign language recognition using CNN with 95% accuracy",
      status: "completed"
    },
    { 
      id: 2, 
      title: "RAG Knowledge Bot", 
      tags: ["nlp", "retrieval"], 
      short: "RAG with vector DB", 
      link: "#",
      description: "Question answering system with semantic search using FAISS",
      status: "completed"
    },
    { 
      id: 3, 
      title: "MLOps Pipeline", 
      tags: ["mlops", "ci/cd"], 
      short: "end-to-end training & deploy", 
      link: "#",
      description: "Automated ML pipeline with monitoring and versioning",
      status: "in-progress"
    },
    { 
      id: 4, 
      title: "Portfolio Site", 
      tags: ["web", "react"], 
      short: "This responsive site", 
      link: "#",
      description: "Modern portfolio with dark mode and animations",
      status: "completed"
    },
    { 
      id: 5, 
      title: "Image Search", 
      tags: ["cv", "search"], 
      short: "Visual search POC", 
      link: "#",
      description: "Reverse image search engine using feature extraction",
      status: "completed"
    },
    { 
      id: 6, 
      title: "Cloud Cost Optimizer", 
      tags: ["cloud", "infra"], 
      short: "Cost analysis tool", 
      link: "#",
      description: "AWS cost optimization dashboard with recommendations",
      status: "planned"
    }
  ];

  // Extract all unique tags from projects
  const allTags = ["all", ...new Set(sampleProjects.flatMap(p => p.tags))];
  
  // Filter projects based on selected tag
  const filteredProjects = filter === "all" 
    ? sampleProjects 
    : sampleProjects.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="py-20 md:py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-black z-0"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header - Fixed alignment */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto px-4">
            A showcase of my work in machine learning, web development, and cloud technologies
          </p>
        </div>

        {/* Filter Controls - Fixed alignment */}
        <div className="mb-10 md:mb-12 p-4 md:p-6 bg-gray-900/50 backdrop-blur-sm rounded-xl md:rounded-2xl border border-gray-800 mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-0 text-center md:text-left">
              Filter by Technology
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-2xl md:text-3xl font-bold text-cyan-300">{filteredProjects.length}</span>
              <span className="text-gray-400 text-sm md:text-base">projects</span>
            </div>
          </div>
          
          {/* Filter buttons - Fixed wrapping and alignment */}
          <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
            {allTags.map(tag => (
              <button
                key={tag}
                className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5 text-sm md:text-base flex items-center justify-center ${
                  filter === tag 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25' 
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700'
                }`}
                onClick={() => setFilter(tag)}
              >
                <span>{tag === "all" ? "All Projects" : tag}</span>
                <span className="ml-1.5 md:ml-2 px-1.5 md:px-2 py-0.5 text-xs rounded-full bg-gray-900/50 min-w-[24px] text-center">
                  {tag === "all" 
                    ? sampleProjects.length 
                    : sampleProjects.filter(p => p.tags.includes(tag)).length
                  }
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid - Fixed card alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="group relative bg-gray-900/60 backdrop-blur-sm rounded-xl p-5 md:p-6 border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 md:hover:-translate-y-2 hover:shadow-xl md:hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col h-full"
            >
              {/* Status Badge */}
              <div className="absolute top-3 right-3 md:top-4 md:right-4">
                <div className={`px-2.5 py-1 rounded-full text-xs md:text-sm font-medium ${
                  project.status === "completed" ? 'bg-green-900/30 text-green-400 border border-green-700/50' :
                  project.status === "in-progress" ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-700/50' :
                  'bg-gray-800 text-gray-400 border border-gray-700'
                }`}>
                  {project.status === "completed" ? '✓ Completed' : 
                   project.status === "in-progress" ? '🔄 In Progress' : 
                   '📅 Planned'}
                </div>
              </div>

              {/* Icon */}
              <div className="text-3xl md:text-4xl mb-3 md:mb-4">
                {project.tags.includes("cv") && "👁️"}
                {project.tags.includes("nlp") && "💬"}
                {project.tags.includes("mlops") && "⚙️"}
                {project.tags.includes("web") && "🌐"}
                {project.tags.includes("react") && "⚛️"}
                {project.tags.includes("cloud") && "☁️"}
                {project.tags.includes("infra") && "🛠️"}
                {project.tags.includes("retrieval") && "🔍"}
                {project.tags.includes("tensorflow") && "🧠"}
                {project.tags.includes("ci/cd") && "🔄"}
                {project.tags.includes("search") && "🔎"}
              </div>
              
              {/* Project Info */}
              <div className="flex-grow">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-cyan-400 font-medium mb-2 md:mb-3 text-sm md:text-base">{project.short}</p>
                <p className="text-gray-300 mb-4 md:mb-6 text-sm md:text-base line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tags - Fixed alignment */}
              <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4 md:mb-6">
                {project.tags.map(tag => (
                  <span 
                    key={tag}
                    className="px-2.5 py-1 bg-gray-800 text-gray-300 rounded-full text-xs md:text-sm hover:bg-cyan-900/30 hover:text-cyan-300 cursor-pointer transition-all inline-flex items-center"
                    onClick={() => setFilter(tag)}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions - Fixed alignment */}
              <div className="mt-auto flex justify-between items-center pt-3 md:pt-4 border-t border-gray-800">
                <a 
                  href={project.link}
                  className="flex items-center text-cyan-400 hover:text-cyan-300 font-medium group text-sm md:text-base"
                >
                  View Details
                  <svg 
                    className="w-3.5 h-3.5 md:w-4 md:h-4 ml-1.5 md:ml-2 group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                
                <div className="flex gap-1 md:gap-2">
                  <button 
                    className="p-1.5 md:p-2 text-gray-400 hover:text-cyan-400 hover:bg-cyan-900/20 rounded-lg transition-colors"
                    aria-label="Bookmark project"
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                  <button 
                    className="p-1.5 md:p-2 text-gray-400 hover:text-cyan-400 hover:bg-cyan-900/20 rounded-lg transition-colors"
                    aria-label="Share project"
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State - Fixed alignment */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 md:py-16 max-w-2xl mx-auto">
            <div className="text-5xl md:text-6xl mb-4 md:mb-6">🔍</div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
              No projects found
            </h3>
            <p className="text-gray-400 mb-6 md:mb-8 text-sm md:text-base px-4">
              We couldn't find any projects matching "{filter}". Try a different filter or browse all projects.
            </p>
            <button 
              className="px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 md:hover:-translate-y-1 text-sm md:text-base"
              onClick={() => setFilter("all")}
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

// Full Screen Overlay Component
const FullScreenOverlay = ({ isOpen, onClose, content }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Full Screen Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative w-full max-w-6xl mx-auto bg-gradient-to-br from-gray-900 via-gray-950 to-black rounded-3xl shadow-2xl overflow-hidden border border-cyan-500/20">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-50 p-2 text-gray-400 hover:text-white bg-gray-900/50 hover:bg-gray-800/80 rounded-full transition-all duration-300 hover:scale-110 border border-gray-700/50"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          {/* Content */}
          <div className="p-8 md:p-12">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};

// Home Content Component
const HomeContent = () => (
  <div className="text-white">
    <div className="text-center mb-12">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
        Welcome Home
      </h1>
      <p className="text-xl text-gray-300 max-w-3xl mx-auto">
        This is a full-screen overlay showcasing what a dedicated Home page would look like.
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
      <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800">
        <div className="text-cyan-400 text-4xl mb-4">🚀</div>
        <h3 className="text-xl font-bold mb-3">Modern Design</h3>
        <p className="text-gray-300">Clean, responsive layouts with smooth animations.</p>
      </div>
      
      <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800">
        <div className="text-cyan-400 text-4xl mb-4">⚡</div>
        <h3 className="text-xl font-bold mb-3">Fast Performance</h3>
        <p className="text-gray-300">Optimized for speed and excellent user experience.</p>
      </div>
      
      <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-800">
        <div className="text-cyan-400 text-4xl mb-4">🎯</div>
        <h3 className="text-xl font-bold mb-3">User Focused</h3>
        <p className="text-gray-300">Intuitive navigation and engaging interactions.</p>
      </div>
    </div>
  </div>
);

export default function App() {
  const [isHomeOpen, setIsHomeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleNavClick = (section) => {
    setActiveSection(section);
    
    if (section === 'home') {
      setIsHomeOpen(true);
    } else {
      // Scroll to section
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
        <Navbar onNavClick={handleNavClick} activeSection={activeSection} />
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
        <Footer />
        
        {/* Add custom animations */}
        <style jsx global>{`
          @keyframes blob {
            0% {
              transform: translate(0px, 0px) scale(1);
            }
            33% {
              transform: translate(30px, -50px) scale(1.1);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.9);
            }
            100% {
              transform: translate(0px, 0px) scale(1);
            }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          .animation-delay-4000 {
            animation-delay: 4s;
          }
          
          /* For line clamping */
          .line-clamp-1 {
            overflow: hidden;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 1;
          }
          
          .line-clamp-3 {
            overflow: hidden;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
          }
        `}</style>
      </div>

      {/* Full Screen Home Overlay */}
      <FullScreenOverlay 
        isOpen={isHomeOpen} 
        onClose={() => setIsHomeOpen(false)}
        content={<HomeContent />}
      />
    </>
  );
}