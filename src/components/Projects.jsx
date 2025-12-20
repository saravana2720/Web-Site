import React, { useEffect, useState } from "react";
import "./Projects.css";

const projectsData = [
  { title: "Banana Trading App", short: "Web Application", description: "Banana trading app for Sri Maha Lakshmi Traders, providing streamlined operations with a clean UI, interactive features, and fast deployment.and deployed on Netlify." },
  { title: "Real-Time Object Detection", short: "Computer Vision", description: "AI-powered real-time object detection from live video streams using deep learning techniques." },
  { title: "Sign Language Classifier", short: "Deep Learning", description: "An AI-powered system designed to identify hand gestures and translate them into corresponding sign language representations." },
  { title: "Chat Bot", short: "Generative AI", description: "An intelligent knowledge chatbot leveraging Retrieval-Augmented Generation to provide accurate responses grounded in relevant documents." },
  { title: "MLOps Pipeline", short: "MLOps", description: "An MLOps workflow that ensures reliable model deployment, continuous monitoring, and scalable machine learning solutions." },
  { title: "SkillMorph Solutions Web App", short: "Business Website", description: "SkillMorph Solutions Web App – a modern, intuitive business application designed for performance and usability." }
];

const Projects = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const firstThree = projectsData.slice(0, 3);
  const lastThree = projectsData.slice(3, 6);

  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">
        <span className="gradient-text">OUR PROJECTS</span>
      </h2>

      <p className="projects-subtitle">
        At <span>TriMinds Tech</span>, Each project reflects our passion for intelligent design, creativity, and real-world impact. Whether enhancing digital experiences or automating workflows, we craft smart, efficient solutions that drive meaningful results..
      </p>

      {/* DESKTOP MARQUEE */}
      {!isMobile && (
        <div className="projects-marquee-wrapper">
          <div className="projects-row marquee-left">
            {[...firstThree, ...firstThree].map((project, index) => (
              <div className="project-card" key={index}>
                <h3 className="gradient-text">{project.title}</h3>
                <div className="project-short">{project.short}</div>
                <span className="card-line"></span>
                <p>{project.description}</p>
              </div>
            ))}
          </div>

          <div className="projects-row marquee-right">
            {[...lastThree, ...lastThree].map((project, index) => (
              <div className="project-card" key={index}>
                <h3 className="gradient-text">{project.title}</h3>
                <div className="project-short">{project.short}</div>
                <span className="card-line"></span>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE GRID */}
      {isMobile && (
        <div className="projects-mobile-grid">
          {projectsData.slice(0, 6).map((project, index) => (
            <div className="project-card" key={index}>
              <h3 className="gradient-text">{project.title}</h3>
              <div className="project-short">{project.short}</div>
              <span className="card-line"></span>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
