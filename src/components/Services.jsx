import React from "react";
import { 
  FaCode, 
  FaServer, 
  FaBrain, 
  FaCloudUploadAlt,
  FaChevronRight,
  FaLightbulb,
  FaRocket,
  FaShieldAlt,
  FaCogs,
  FaChartLine,
  FaInfinity
} from "react-icons/fa";
import { GiArtificialIntelligence, GiProgression, 
         GiSpiderWeb, GiCpu, GiAbstract050 } from "react-icons/gi";

export default function Services() {
  // Main logo configuration - set to true when you have a main logo
  const useLogoImage = false; // Change to true when you have a logo image
  const logoPath = "/logo.png"; // Path to your logo image

  // Service-specific logo configuration
  const useServiceLogos = false; // Change to true when you have service logos
  const serviceLogos = {
    "Web Development": "/service-logos/web-dev.png",
    "Full-Stack Architecture": "/service-logos/fullstack.png",
    "AI-Powered Automation": "/service-logos/ai-auto.png",
    "Intelligent AI Systems": "/service-logos/ai-systems.png",
    "Data Engineering": "/service-logos/data-engineer.png",
    "Cloud & DevOps": "/service-logos/cloud-devops.png"
  };

  const services = [
    {
      title: "Web Development",
      description: "We design futuristic, responsive interfaces using modern technologies like React, Next.js, and Tailwind CSS.",
      technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
      color: "from-blue-500 to-cyan-400",
      bgColor: "bg-gradient-to-br from-blue-500/10 to-cyan-500/5",
      borderColor: "group-hover:border-blue-500/50",
      logo: useServiceLogos ? serviceLogos["Web Development"] : null,
      icon: <GiSpiderWeb />
    },
    {
      title: "Full-Stack Architecture",
      description: "Build scalable and secure backend systems with robust APIs, databases, and microservices architecture.",
      technologies: ["Python", "Node.js", "FastAPI", "Express"],
      color: "from-indigo-500 to-purple-400",
      bgColor: "bg-gradient-to-br from-indigo-500/10 to-purple-500/5",
      borderColor: "group-hover:border-indigo-500/50",
      logo: useServiceLogos ? serviceLogos["Full-Stack Architecture"] : null,
      icon: <GiCpu />
    },
    {
      title: "AI-Powered Automation",
      description: "Automate complex workflows and business processes using cutting-edge AI and machine learning.",
      technologies: ["LangChain", "OpenAI", "RAG", "Automation"],
      color: "from-green-500 to-emerald-400",
      bgColor: "bg-gradient-to-br from-green-500/10 to-emerald-500/5",
      borderColor: "group-hover:border-green-500/50",
      logo: useServiceLogos ? serviceLogos["AI-Powered Automation"] : null,
      icon: <GiAbstract050 />
    },
    {
      title: "Intelligent AI Systems",
      description: "Create advanced AI solutions with deep learning, computer vision, and natural language processing.",
      technologies: ["TensorFlow", "PyTorch", "ML", "NLP"],
      color: "from-purple-500 to-pink-400",
      bgColor: "bg-gradient-to-br from-purple-500/10 to-pink-500/5",
      borderColor: "group-hover:border-purple-500/50",
      logo: useServiceLogos ? serviceLogos["Intelligent AI Systems"] : null,
      icon: <FaBrain />
    },
    {
      title: "Data Engineering",
      description: "Design and optimize data pipelines, warehouses, and analytics platforms for data-driven decisions.",
      technologies: ["SQL", "PostgreSQL", "Big Data", "ETL"],
      color: "from-orange-500 to-yellow-400",
      bgColor: "bg-gradient-to-br from-orange-500/10 to-yellow-500/5",
      borderColor: "group-hover:border-orange-500/50",
      logo: useServiceLogos ? serviceLogos["Data Engineering"] : null,
      icon: <FaChartLine />
    },
    {
      title: "Cloud & DevOps",
      description: "Deploy, scale, and maintain applications with modern cloud infrastructure and CI/CD pipelines.",
      technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      color: "from-red-500 to-rose-400",
      bgColor: "bg-gradient-to-br from-red-500/10 to-rose-500/5",
      borderColor: "group-hover:border-red-500/50",
      logo: useServiceLogos ? serviceLogos["Cloud & DevOps"] : null,
      icon: <FaInfinity />
    },
  ];

  const features = [
    {
      icon: <FaLightbulb className="text-3xl" />,
      title: "Innovation First",
      description: "Cutting-edge solutions for tomorrow's challenges",
      color: "text-yellow-400"
    },
    {
      icon: <FaRocket className="text-3xl" />,
      title: "Fast Delivery",
      description: "Agile development with rapid deployment",
      color: "text-cyan-400"
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Enterprise Security",
      description: "Bank-level security for all projects",
      color: "text-green-400"
    },
    {
      icon: <FaCogs className="text-3xl" />,
      title: "24/7 Support",
      description: "Round-the-clock technical assistance",
      color: "text-blue-400"
    }
  ];

  return (
    <section id="services" className="relative overflow-hidden bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-24">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[800px] h-[800px] bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,207,255,0.1)_1px,transparent_1px),linear-gradient(0deg,rgba(0,207,255,0.1)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Header with Logo */}
        <div className="text-center mb-20">
          {/* Logo Section */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative group mb-6">
              {useLogoImage ? (
                // Image Logo Option
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/10 p-3 backdrop-blur-sm">
                  <img
                    src={logoPath}
                    alt="Trimind Tech Logo"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
              ) : (
                // Text Logo Option (Current)
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-500/30">
                  <span className="text-3xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent">
                    T
                  </span>
                </div>
              )}
              
              {/* Animated elements */}
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse shadow-lg delay-300"></div>
            </div>
            
            {/* Company name */}
            <div className="mb-8">
              <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                Our Services
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Trimind Tech
                </span>
              </h1>
            </div>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-8">
            <GiProgression className="text-cyan-400" />
            <span className="text-cyan-300 font-medium">Our Capabilities</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Premium Services
            </span>{" "}
            For Your Success
          </h2>
          
          <div className="w-32 h-1.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 mx-auto mb-10 rounded-full"></div>
          
          <p className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-300 leading-relaxed">
            We deliver <span className="text-cyan-300 font-semibold">cutting-edge technology solutions</span> that 
            transform ideas into scalable, intelligent, and impactful digital products. 
            Your vision, our expertise.
          </p>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-gradient-to-br from-gray-800/30 to-gray-900/20 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
            >
              <div className={`mb-4 ${feature.color} transform group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-500`}></div>
              
              {/* Animated Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500 animate-pulse-slow`}></div>
              
              {/* Main Card */}
              <div className={`relative h-full rounded-2xl ${service.bgColor} border border-white/10 p-8 transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-2xl backdrop-blur-lg ${service.borderColor}`}>
                {/* Service Logo/Icons Container */}
                <div className="relative mb-8">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                    {service.logo ? (
                      // Service Logo Image
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-white/10 p-2">
                        <img
                          src={service.logo}
                          alt={`${service.title} Logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      // Service Icon (fallback)
                      <div className="text-3xl text-white">
                        {service.icon}
                      </div>
                    )}
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-r from-white/20 to-transparent backdrop-blur-sm border border-white/10"></div>
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-gradient-to-r from-white/10 to-transparent backdrop-blur-sm border border-white/5"></div>
                  
                  {/* Service Badge */}
                  <div className="absolute -top-3 -right-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 border border-white/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{index + 1}</span>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-6 group-hover:text-white transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-8 leading-relaxed">
                  {service.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {service.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-4 py-2 text-sm rounded-xl bg-gradient-to-r ${service.color} bg-opacity-10 text-gray-300 border border-white/10 hover:border-white/20 transition-colors group-hover:scale-105`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Learn More Button */}
                <button className="group/btn w-full flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-900/30 border border-white/10 hover:border-cyan-500/50 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 transition-all duration-300">
                  <span className="font-medium">Learn More</span>
                  <FaChevronRight className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                </button>

                {/* Bottom Glow Line */}
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-70 transition-opacity duration-500 rounded-full`}></div>
              </div>

              {/* Connection Dots (Desktop only) */}
              {index < services.length - 1 && (
                <>
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-2 h-2 bg-cyan-400 rounded-full transform -translate-y-1/2 animate-pulse"></div>
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent transform -translate-y-1/2"></div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 border border-white/10 p-8 md:p-12 mb-20 backdrop-blur-lg">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,207,255,0.2)_0%,transparent_50%)]"></div>
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                  <GiArtificialIntelligence className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">
                    Ready to Transform Your Business?
                  </h3>
                  <p className="text-gray-400">
                    Let's build something extraordinary together
                  </p>
                </div>
              </div>
            </div>
            
            <a
              href="#contact"
              className="group inline-flex items-center gap-4 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white font-bold shadow-2xl hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <FaChevronRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </div>

        {/* Process Overview */}
        <div className="relative">
          <h3 className="text-3xl font-bold text-center mb-4">
            Our <span className="text-cyan-300">Development</span> Process
          </h3>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            A streamlined approach to ensure quality, efficiency, and success
          </p>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent transform -translate-y-1/2"></div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Discovery & Planning", desc: "Analyze requirements and plan architecture", icon: <FaLightbulb /> },
                { step: "02", title: "Design & Prototyping", desc: "Create wireframes and interactive prototypes", icon: <FaCode /> },
                { step: "03", title: "Development & Testing", desc: "Build with agile methodology and QA", icon: <FaServer /> },
                { step: "04", title: "Deployment & Support", desc: "Launch, monitor, and provide ongoing support", icon: <FaCloudUploadAlt /> }
              ].map((process, index) => (
                <div key={index} className="relative">
                  {/* Step Indicator */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-900 to-gray-950 border border-cyan-500/30 flex items-center justify-center text-2xl font-bold text-cyan-300 shadow-2xl">
                      {process.icon}
                    </div>
                  </div>
                  
                  <div className="pt-12 text-center">
                    <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-300 text-sm font-medium mb-4">
                      {process.step}
                    </div>
                    <h4 className="font-bold text-xl mb-3">{process.title}</h4>
                    <p className="text-gray-400">{process.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.3; }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}