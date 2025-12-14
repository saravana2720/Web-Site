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
  const services = [
    {
      title: "Web Development",
      description: "Futuristic, responsive interfaces using React, Next.js, and Tailwind CSS.",
      technologies: ["React", "Next.js", "Tailwind", "TypeScript"],
      color: "from-blue-500 to-cyan-400",
      bgColor: "bg-gradient-to-br from-blue-500/10 to-cyan-500/5",
      borderColor: "group-hover:border-blue-500/50",
      icon: <GiSpiderWeb />
    },
    {
      title: "Full-Stack Architecture",
      description: "Scalable backend systems with APIs, databases, and microservices.",
      technologies: ["Python", "Node.js", "FastAPI", "Express"],
      color: "from-indigo-500 to-purple-400",
      bgColor: "bg-gradient-to-br from-indigo-500/10 to-purple-500/5",
      borderColor: "group-hover:border-indigo-500/50",
      icon: <GiCpu />
    },
    {
      title: "AI Automation",
      description: "Automate workflows using cutting-edge AI and machine learning.",
      technologies: ["LangChain", "OpenAI", "RAG", "Automation"],
      color: "from-green-500 to-emerald-400",
      bgColor: "bg-gradient-to-br from-green-500/10 to-emerald-500/5",
      borderColor: "group-hover:border-green-500/50",
      icon: <GiAbstract050 />
    },
    {
      title: "AI Systems",
      description: "Advanced AI with deep learning, computer vision, and NLP.",
      technologies: ["TensorFlow", "PyTorch", "ML", "NLP"],
      color: "from-purple-500 to-pink-400",
      bgColor: "bg-gradient-to-br from-purple-500/10 to-pink-500/5",
      borderColor: "group-hover:border-purple-500/50",
      icon: <FaBrain />
    },
    {
      title: "Data Engineering",
      description: "Design data pipelines and analytics platforms for insights.",
      technologies: ["SQL", "PostgreSQL", "Big Data", "ETL"],
      color: "from-orange-500 to-yellow-400",
      bgColor: "bg-gradient-to-br from-orange-500/10 to-yellow-500/5",
      borderColor: "group-hover:border-orange-500/50",
      icon: <FaChartLine />
    },
    {
      title: "Cloud & DevOps",
      description: "Deploy and scale applications with modern cloud infrastructure.",
      technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      color: "from-red-500 to-rose-400",
      bgColor: "bg-gradient-to-br from-red-500/10 to-rose-500/5",
      borderColor: "group-hover:border-red-500/50",
      icon: <FaInfinity />
    },
  ];

  const features = [
    {
      icon: <FaLightbulb className="text-xl" />,
      title: "Innovation First",
      description: "Cutting-edge solutions",
      color: "text-yellow-400"
    },
    {
      icon: <FaRocket className="text-xl" />,
      title: "Fast Delivery",
      description: "Rapid deployment",
      color: "text-cyan-400"
    },
    {
      icon: <FaShieldAlt className="text-xl" />,
      title: "Enterprise Security",
      description: "Bank-level security",
      color: "text-green-400"
    },
    {
      icon: <FaCogs className="text-xl" />,
      title: "24/7 Support",
      description: "Technical assistance",
      color: "text-blue-400"
    }
  ];

  return (
    <section id="services" className="relative overflow-hidden bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 py-16 md:py-20">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4 max-w-7xl">
        {/* Header Section - More Compact */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-4">
            <GiProgression className="text-cyan-400 text-sm" />
            <span className="text-cyan-300 font-medium text-sm">Our Services</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Premium Services
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 mx-auto mb-6 rounded-full"></div>
          
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge technology solutions that transform ideas into scalable, intelligent digital products.
          </p>
        </div>

        {/* Features Row - Smaller */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-4 rounded-xl bg-gradient-to-br from-gray-800/30 to-gray-900/20 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 backdrop-blur-sm"
            >
              <div className={`mb-3 ${feature.color} flex justify-center`}>
                {feature.icon}
              </div>
              <h4 className="font-bold text-center text-sm md:text-base mb-1">{feature.title}</h4>
              <p className="text-xs text-gray-400 text-center">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Services Grid - More Compact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative h-full"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-all duration-500`}></div>
              
              {/* Main Card */}
              <div className={`relative h-full rounded-2xl ${service.bgColor} border border-white/10 p-6 transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl backdrop-blur-lg ${service.borderColor} flex flex-col`}>
                {/* Service Icon */}
                <div className="mb-5 flex items-center justify-between">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-2xl text-white">
                      {service.icon}
                    </div>
                  </div>
                  
                  {/* Service Badge */}
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-gray-900 to-gray-800 border border-white/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{index + 1}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors line-clamp-1">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow line-clamp-3">
                  {service.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 text-xs rounded-lg bg-gradient-to-r ${service.color} bg-opacity-10 text-gray-300 border border-white/10 hover:border-white/20 transition-colors`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Learn More Button */}
                <button className="group/btn w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/30 border border-white/10 hover:border-cyan-500/50 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 transition-all duration-300 text-sm">
                  <span className="font-medium">Learn More</span>
                  <FaChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action - More Compact */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800/30 to-gray-900/30 border border-white/10 p-6 md:p-8 mb-16 backdrop-blur-lg">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                <GiArtificialIntelligence className="text-lg" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-1">
                  Ready to Transform Your Business?
                </h3>
                <p className="text-gray-400 text-sm">
                  Let's build something extraordinary together
                </p>
              </div>
            </div>
            
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white font-bold shadow-xl hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300 whitespace-nowrap text-sm md:text-base"
            >
              <span>Start Your Project</span>
              <FaChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>

        {/* Process Overview - More Compact */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-center mb-4">
            Our <span className="text-cyan-300">Process</span>
          </h3>
          <p className="text-gray-400 text-center mb-8 max-w-xl mx-auto text-sm">
            A streamlined approach to ensure quality and success
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "Analyze requirements", icon: <FaLightbulb className="text-lg" /> },
              { step: "02", title: "Design", desc: "Create prototypes", icon: <FaCode className="text-lg" /> },
              { step: "03", title: "Develop", desc: "Build & test", icon: <FaServer className="text-lg" /> },
              { step: "04", title: "Deploy", desc: "Launch & support", icon: <FaCloudUploadAlt className="text-lg" /> }
            ].map((process, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-900 to-gray-950 border border-cyan-500/30 flex items-center justify-center text-lg font-bold text-cyan-300 shadow-lg mb-4">
                    {process.icon}
                  </div>
                  
                  <div className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-medium mb-2">
                    {process.step}
                  </div>
                  <h4 className="font-bold text-base mb-2">{process.title}</h4>
                  <p className="text-gray-400 text-sm">{process.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}