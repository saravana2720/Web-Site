import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
// Remove this line since you have inline Projects
// import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      
      {/* Projects Section with your CSS styles */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Our Projects
          </h2>
          <div className="projects-grid">
            {/* Example Project Cards */}
            <div className="project-card">
              <h4 className="text-xl font-bold mb-3 text-cyan-300">AI Chat Platform</h4>
              <p className="text-gray-300 mb-4">Advanced chatbot with NLP capabilities</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-sm">Python</span>
              </div>
            </div>
            
            <div className="project-card">
              <h4 className="text-xl font-bold mb-3 text-cyan-300">E-commerce Platform</h4>
              <p className="text-gray-300 mb-4">Full-stack online shopping solution</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded-full text-sm">Next.js</span>
                <span className="px-3 py-1 bg-green-500/10 text-green-300 rounded-full text-sm">MongoDB</span>
              </div>
            </div>
            
            <div className="project-card">
              <h4 className="text-xl font-bold mb-3 text-cyan-300">Data Analytics Dashboard</h4>
              <p className="text-gray-300 mb-4">Real-time business intelligence tool</p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded-full text-sm">TypeScript</span>
                <span className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-full text-sm">GraphQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Contact />
      <Footer />
    </div>
  );
}