import React from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import "./Services.css";

const services = [
  {
    title: "Web Development",
    animation: "/assets/animations/frontend.json",
    description:
      "Designing responsive, visually refined, and high-performance user interfaces that ensure seamless user experiences across all devices.",
  },
  {
    title: "App Architecture",
    animation: "/assets/animations/backend.json",
    description:
      "Designing secure, scalable, and high-performance backend architectures for reliable, efficient, and long-term application stability.",
  },
  {
    title: "AI-Automation",
    animation: "/assets/animations/automation.json",
    description:
      "Automating workflows using Python, LangChain, OpenAI API, reducing manual effort and increasing efficiency.",
  },
  {
    title: "Predictive Intelligent ",
    animation: "/assets/animations/ai.json",
    description:
      " Leveraging advanced analytics to build smart systems that anticipate trends and enhance decision-making.",
  },
  {
    title: "Data Engineering ",
    animation: "/assets/animations/database.json",
    description:
      "Building robust data pipelines and optimizing workflows for scalable, high-performance solutions..",
  },
  {
    title: "Cloud Deployment ",
    animation: "/assets/animations/deployment.json",
    description:
      "Seamlessly deploying and managing applications on the cloud with scalability, security, and optimized performance.",
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        {/* Centered Heading */}
        <h2 className="section-title">Our Services</h2>

        {/* Optional subtitle (CSS already exists) */}
        <p className="lead">
          Building futuristic, scalable, and intelligent digital solutions
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="anim-wrap">
                <Player
                  src={service.animation}
                  autoplay
                  loop
                  style={{ height: 180, width: 180 }}
                />
              </div>

              {/* Use plain h3 to match CSS */}
              <h3>{service.title}</h3>

              <div className="card-body">
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
