import React, { useState } from "react";
import "./Projects.css"; // Make sure to create this CSS file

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
    },
    { 
      id: 7, 
      title: "Real-time Anomaly Detection", 
      tags: ["mlops", "cv"], 
      short: "Streaming anomaly detection", 
      link: "#",
      description: "Real-time anomaly detection for video streams",
      status: "completed"
    },
    { 
      id: 8, 
      title: "ChatGPT Clone", 
      tags: ["nlp", "web"], 
      short: "Conversational AI interface", 
      link: "#",
      description: "Frontend for LLM conversations with chat history",
      status: "completed"
    }
  ];

  // Extract all unique tags from projects
  const allTags = ["all", ...new Set(sampleProjects.flatMap(p => p.tags))];
  
  // Filter projects based on selected tag
  const filteredProjects = filter === "all" 
    ? sampleProjects 
    : sampleProjects.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Projects & Portfolio</h2>
          <p className="section-subtitle">
            Showcasing my work in machine learning, web development, and cloud technologies
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Filter Controls */}
        <div className="filter-container">
          <div className="filter-header">
            <h3 className="filter-title">Filter by Technology</h3>
            <div className="filter-count">
              <span className="count-number">{filteredProjects.length}</span>
              <span className="count-label">projects</span>
            </div>
          </div>
          
          <div className="filter-buttons">
            {allTags.map(tag => (
              <button
                key={tag}
                className={`filter-btn ${filter === tag ? "active" : ""}`}
                onClick={() => setFilter(tag)}
                aria-label={`Filter by ${tag}`}
              >
                <span className="btn-text">{tag === "all" ? "All Projects" : tag}</span>
                <span className="btn-badge">
                  {tag === "all" 
                    ? sampleProjects.length 
                    : sampleProjects.filter(p => p.tags.includes(tag)).length
                  }
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className={`project-card ${project.status}`}
              data-aos="fade-up"
              data-aos-delay={project.id * 100}
            >
              {/* Status Badge */}
              <div className="status-indicator">
                <div className={`status-badge ${project.status}`}>
                  <span className="status-dot"></span>
                  <span className="status-text">
                    {project.status === "completed" ? "✓ Completed" : 
                     project.status === "in-progress" ? "🔄 In Progress" : 
                     "📅 Planned"}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="card-content">
                <div className="card-icon">
                  {project.tags.includes("cv") && "👁️"}
                  {project.tags.includes("nlp") && "💬"}
                  {project.tags.includes("mlops") && "⚙️"}
                  {project.tags.includes("web") && "🌐"}
                  {project.tags.includes("cloud") && "☁️"}
                  {project.tags.includes("infra") && "🛠️"}
                  {project.tags.includes("retrieval") && "🔍"}
                  {project.tags.includes("tensorflow") && "🧠"}
                  {project.tags.includes("ci/cd") && "🔄"}
                  {project.tags.includes("search") && "🔎"}
                </div>
                
                <h3 className="project-title">{project.title}</h3>
                <p className="project-short">{project.short}</p>
                <p className="project-description">{project.description}</p>
              </div>

              {/* Tags */}
              <div className="tags-container">
                {project.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="tag"
                    onClick={() => setFilter(tag)}
                    role="button"
                    tabIndex={0}
                    onKeyPress={(e) => e.key === 'Enter' && setFilter(tag)}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="card-actions">
                <a 
                  href={project.link} 
                  className="view-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View Details</span>
                  <svg 
                    className="arrow-icon" 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
                
                <div className="action-icons">
                  <button className="icon-btn" aria-label="Bookmark project">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                    </svg>
                  </button>
                  <button className="icon-btn" aria-label="Share project">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3 className="empty-title">No projects found</h3>
            <p className="empty-message">
              We couldn't find any projects matching "{filter}". Try a different filter or browse all projects.
            </p>
            <button 
              className="reset-btn" 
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

// Inline styles as a fallback - you can move these to a separate CSS file
const styles = `
  .projects-section {
    padding: 5rem 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .section-header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .section-title {
    font-size: 3rem;
    font-weight: 700;
    background: linear-gradient(45deg, #fff 30%, #f0f0f0 90%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
  }

  .section-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.2rem;
    max-width: 600px;
    margin: 0 auto 2rem;
    line-height: 1.6;
  }

  .section-divider {
    width: 100px;
    height: 4px;
    background: linear-gradient(90deg, #fff, rgba(255, 255, 255, 0.5));
    margin: 2rem auto;
    border-radius: 2px;
  }

  .filter-container {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 3rem;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .filter-title {
    color: white;
    font-size: 1.3rem;
    font-weight: 600;
  }

  .filter-count {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }

  .count-number {
    font-size: 2rem;
    font-weight: 700;
    color: white;
  }

  .count-label {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
  }

  .filter-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .filter-btn {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 50px;
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.9);
    font-size: 0.95rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .filter-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }

  .filter-btn.active {
    background: white;
    color: #667eea;
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
  }

  .btn-badge {
    background: rgba(255, 255, 255, 0.2);
    padding: 0.25rem 0.5rem;
    border-radius: 12px;
    font-size: 0.8rem;
    min-width: 24px;
    text-align: center;
  }

  .filter-btn.active .btn-badge {
    background: #667eea;
    color: white;
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 2rem;
  }

  .project-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    transition: all 0.4s ease;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
    position: relative;
    overflow: hidden;
  }

  .project-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: linear-gradient(90deg, #667eea, #764ba2);
  }

  .project-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  }

  .status-indicator {
    display: flex;
    justify-content: flex-end;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 500;
  }

  .status-badge.completed {
    background: #10b98120;
    color: #10b981;
    border: 1px solid #10b98140;
  }

  .status-badge.in-progress {
    background: #f59e0b20;
    color: #f59e0b;
    border: 1px solid #f59e0b40;
  }

  .status-badge.planned {
    background: #6b728020;
    color: #6b7280;
    border: 1px solid #6b728040;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
  }

  .status-badge.completed .status-dot { background: #10b981; }
  .status-badge.in-progress .status-dot { background: #f59e0b; }
  .status-badge.planned .status-dot { background: #6b7280; }

  .card-content {
    flex-grow: 1;
  }

  .card-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .project-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.5rem;
    line-height: 1.3;
  }

  .project-short {
    color: #667eea;
    font-weight: 600;
    font-size: 1rem;
    margin-bottom: 1rem;
  }

  .project-description {
    color: #4b5563;
    line-height: 1.6;
    font-size: 0.95rem;
    margin-bottom: 1.5rem;
  }

  .tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tag {
    background: linear-gradient(135deg, #667eea10 0%, #764ba210 100%);
    color: #667eea;
    padding: 0.4rem 0.9rem;
    border-radius: 15px;
    font-size: 0.85rem;
    font-weight: 500;
    border: 1px solid #667eea30;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .tag:hover {
    background: #667eea20;
    transform: translateY(-1px);
  }

  .card-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
  }

  .view-btn {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    padding: 0.75rem 1.5rem;
    border-radius: 10px;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, #667eea10 0%, #764ba210 100%);
  }

  .view-btn:hover {
    background: linear-gradient(135deg, #667eea20 0%, #764ba220 100%);
    gap: 1rem;
  }

  .arrow-icon {
    transition: transform 0.3s ease;
  }

  .view-btn:hover .arrow-icon {
    transform: translateX(5px);
  }

  .action-icons {
    display: flex;
    gap: 0.5rem;
  }

  .icon-btn {
    background: none;
    border: none;
    color: #9ca3af;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 8px;
    transition: all 0.2s ease;
  }

  .icon-btn:hover {
    color: #667eea;
    background: #667eea10;
  }

  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    margin-top: 2rem;
  }

  .empty-icon {
    font-size: 4rem;
    margin-bottom: 1.5rem;
  }

  .empty-title {
    font-size: 1.8rem;
    color: #1f2937;
    margin-bottom: 1rem;
  }

  .empty-message {
    color: #6b7280;
    max-width: 400px;
    margin: 0 auto 2rem;
    line-height: 1.6;
  }

  .reset-btn {
    padding: 1rem 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .reset-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
  }

  @media (max-width: 768px) {
    .projects-section {
      padding: 3rem 1rem;
    }
    
    .section-title {
      font-size: 2.2rem;
    }
    
    .projects-grid {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    
    .filter-buttons {
      justify-content: center;
    }
    
    .project-card {
      padding: 1.5rem;
    }
  }

  @media (max-width: 480px) {
    .section-title {
      font-size: 1.8rem;
    }
    
    .filter-btn {
      padding: 0.6rem 1rem;
      font-size: 0.85rem;
    }
  }
`;

// Add styles to document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);
}

export default Projects;