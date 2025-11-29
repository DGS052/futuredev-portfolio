import './Projects.css'
import ScrollReveal from '../components/ScrollReveal'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

import alzheimerImg from '../assets/alzheimer-project.jpeg'
import saasImg from '../assets/saas-project.jpeg'

function Projects() {
  const projects = [
    {
      title: "Alzheimer's Detection AI",
      period: "Jan 2025 - Feb 2025",
      description:
        "Machine learning model to detect early-stage Alzheimer's using cognitive assessment data. Achieved 85%+ accuracy using logistic regression.",
      tech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
      features: [
        "Enhanced data cleaning workflows improving efficiency by 30%",
        "Engineered cognitive metrics for better prediction",
        "Optimized ML models for predictive analytics",
        "Deployed via Streamlit for real-time insights"
      ],
      github: "https://github.com/Swayam12",
      live: null,
      image: alzheimerImg          // ← About section wali image
    },
    {
      title: 'SaaS Habit Tracker with Analytics',
      period: 'April 2025 - June 2025',
      description:
        'Full-stack habit tracking platform with journaling, mood detection, and productivity insights using JWT authentication and MongoDB.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Chart.js', 'JWT', 'OpenAI API'],
      features: [
        'User authentication with JWT for secure access',
        'Mood detection and sentiment analysis',
        'Weekly/monthly progress visualization via Chart.js',
        'Habit behavioral patterns tracking over time'
      ],
      github: 'https://github.com/Swayam12',
      live: null,
      image: saasImg               // ← About section wali image
    },
    {
      title: 'AI Form Filler Chrome Extension',
      period: 'Sept 2024 - Nov 2024',
      description:
        'Chrome extension that automatically fills forms using AI-powered data extraction and prediction capabilities.',
      tech: ['JavaScript', 'Chrome API', 'Python', 'Flask'],
      features: [
        'Automatic form field detection',
        'AI-powered data suggestions',
        'One-click auto-fill functionality',
        'Secure data handling'
      ],
      github: 'https://github.com/Swayam12',
      live: null,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop'
    }
  ]

  return (
    <section id="projects" className="projects-section">
      <div className="projects-background">
        <div className="grid-overlay"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="projects-container">
        <ScrollReveal>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Building intelligent solutions with modern technologies
          </p>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={0.2 * (index + 1)}>
              <div className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaGithub /> Code
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <FaExternalLinkAlt /> Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <span className="project-period">{project.period}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="project-features">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
