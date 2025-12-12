import React from "react";
import { 
  FaLightbulb, 
  FaRocket, 
  FaShieldAlt, 
  FaBrain 
} from "react-icons/fa";
import { GiArtificialIntelligence } from "react-icons/gi";

export default function About() {
  const features = [
    {
      icon: <FaLightbulb />,
      title: "Innovation Driven",
      description: "We push boundaries with cutting-edge technologies and creative solutions",
      color: "text-yellow-400"
    },
    {
      icon: <FaRocket />,
      title: "Fast & Scalable",
      description: "High-performance solutions that grow with your business needs",
      color: "text-indigo-400"
    },
    {
      icon: <FaShieldAlt />,
      title: "Reliable & Secure",
      description: "Enterprise-grade security and 99.9% uptime guarantee",
      color: "text-green-400"
    },
    {
      icon: <FaBrain />,
      title: "AI-Powered",
      description: "Intelligent automation and machine learning integration",
      color: "text-purple-400"
    }
  ];

  const services = [
    "Web Development & Design",
    "AI & Machine Learning Solutions",
    "Cloud Architecture & Deployment",
    "Mobile App Development",
    "E-commerce Solutions",
    "API Integration & Development"
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 text-white" id="about">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-6">
            About Trimind Tech
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Building the{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Future
            </span>{" "}
            of Digital Solutions
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-8 rounded-full"></div>
          
          <p className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-300 leading-relaxed">
            We're not just developers; we're{" "}
            <span className="font-semibold text-indigo-300">digital architects</span> crafting 
            intelligent solutions that transform businesses and drive innovation in the AI era.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: Main Content */}
          <div>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl"></div>
              
              <h3 className="text-3xl font-bold mb-8">
                Who <span className="text-indigo-300">We Are</span>
              </h3>
              
              <div className="space-y-6 text-lg text-gray-300">
                <p className="leading-relaxed">
                  Founded on the principles of innovation and excellence, <span className="font-semibold text-white">Trimind Tech</span> is a 
                  forward-thinking technology partner that helps businesses navigate the digital landscape 
                  with confidence.
                </p>
                
                <p className="leading-relaxed">
                  We combine <span className="text-indigo-300 font-medium">technical expertise</span> with <span className="text-purple-300 font-medium">strategic thinking</span> to deliver 
                  solutions that not only meet today's requirements but are engineered for tomorrow's challenges.
                </p>
                
                <p className="leading-relaxed">
                  Our team of passionate developers, designers, and AI specialists work collaboratively 
                  to transform complex problems into elegant, scalable solutions that drive real business value.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-300 mb-2">5+</div>
                  <div className="text-sm text-gray-400">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-300 mb-2">100%</div>
                  <div className="text-sm text-gray-400">Client Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-300 mb-2">2+</div>
                  <div className="text-sm text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-300 mb-2">24/7</div>
                  <div className="text-sm text-gray-400">Support</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Features Grid */}
          <div>
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/30 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/10"
                >
                  <div className={`text-3xl mb-4 ${feature.color} transform group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services Section */}
        <div className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 rounded-3xl p-8 md:p-12 border border-white/10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">
              Our <span className="text-indigo-300">Expertise</span>
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/20 hover:bg-gray-800/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <GiArtificialIntelligence className="text-indigo-400 text-xl" />
                </div>
                <span className="font-medium text-gray-200 group-hover:text-white transition-colors">
                  {service}
                </span>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
              <FaLightbulb className="text-yellow-400 text-2xl" />
              <p className="text-xl font-medium">
                Our Mission:{" "}
                <span className="text-indigo-300">
                  Empower businesses with intelligent technology solutions
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="text-xl text-gray-300 mb-8">
            Ready to transform your digital presence?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-lg shadow-2xl hover:shadow-indigo-500/30 hover:scale-105 transition-all duration-300"
          >
            <span>Start Your Project</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}