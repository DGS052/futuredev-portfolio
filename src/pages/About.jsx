import './About.css'
import ScrollReveal from '../components/ScrollReveal'
import alzheimerImg from '../assets/alzheimer-project.jpeg'
import saasImg from '../assets/saas-project.jpeg'

function About() {
  const skills = {
    languages: ["Python", "JavaScript", "C++", "SQL"],
    frontend: ["React.js", "HTML5", "CSS3", "Chart.js"],
    backend: ["Node.js", "Express.js", "Flask", "OpenAI API"],
    databases: ["MongoDB", "PostgreSQL"],
    tools: ["Git", "GitHub", "Firebase", "Streamlit", "Netlify", "VS Code", "Postman"],
    dataViz: ["Matplotlib", "Seaborn", "Plotly", "Chart.js"],
    mlAi: ["Scikit-learn", "Pandas", "NumPy", "TensorFlow"]
  }

  const projects = [
    {
      title: "Alzheimer's Detection via Cognitive Assessment & Machine Learning",
      date: "Jan 2025 - Feb 2025",
      tech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
      image: alzheimerImg,
      points: [
        "Developed a machine learning model to identify early-stage Alzheimer's using cognitive assessment data",
        "Achieved 85%+ model accuracy using logistic regression",
        "Deployed a user-friendly screening tool with Streamlit, enabling real-time predictions and accessibility"
      ]
    },
    {
      title: "SaaS Habit Tracker with Analytics",
      date: "April 2025 - June 2025",
      tech: ["React.js", "Node.js", "MongoDB", "Chart.js", "JWT", "OpenAI API"],
      image: saasImg,
      points: [
        "Built a habit tracking platform using MERN stack with journaling, mood detection, and productivity insights",
        "Implemented user authentication with JWT for secure access",
        "Integrated sentiment analysis APIs, visualized weekly/monthly progress via Chart.js",
        "Enabled habit behavioral patterns tracking over time"
      ]
    },
    {
      title: "Form Filler Chrome Extension",
      date: "Sept 2024 - Nov 2024",
      tech: ["React.js", "Node.js", "MongoDB", "Chart.js"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop",
      points: [
        "Built a full-stack habit tracking platform using MERN stack with journaling and productivity insights",
        "Implemented user authentication with JWT, daily habit checklists, and a streak system with notifications",
        "Integrated sentiment APIs to analyze journal entries using sentiment APIs (OpenAI)"
      ]
    }
  ]

  const achievements = [
    {
      title: "HACK 8.0 Participant",
      description:
        "Participated in a national-level hackathon organized by MNNIT Allahabad as part of Team Ctrl Freaks. Gained hands-on experience in collaborative development, rapid prototyping, and presenting scalable tech solutions."
    },
    {
      title: "Runner-up - Hack for Impact 2025",
      description:
        "Secured runner-up position in Hack for Impact 2025, a national-level 24-hour offline hackathon organized by E-Cell IIITb. Demonstrated strong teamwork, rapid problem-solving, and full-stack development skills."
    },
    {
      title: "Published Research Paper",
      description:
        "Published a research paper on early-stage Alzheimer's detection leveraging cognitive assessment metrics and ML (Logistic Regression, SVM, Random Forest)."
    }
  ]

  return (
    <section id="about" className="about-section">
      <div className="floating-dots">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="dot"></div>
        ))}
      </div>

      <div className="floating-shapes-about">
        <div className="shape-about shape-about-1"></div>
        <div className="shape-about shape-about-2"></div>
        <div className="shape-about shape-about-3"></div>
      </div>

      <div className="scan-line"></div>

      <div className="about-container">
        <ScrollReveal>
          <h2 className="section-title">About Me</h2>
        </ScrollReveal>

        {/* Introduction */}
        <ScrollReveal delay={0.2}>
          <div className="about-intro">
            <div className="intro-image">
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop"
                alt="Coding"
                className="intro-img"
              />
            </div>
            <div className="intro-text-wrapper">
              <p className="intro-text">
                I'm a <span className="highlight">Full Stack Developer & AI/ML Enthusiast</span> currently working as a
                Software Development Engineer Intern at <span className="highlight">Qorvia Technologies</span>, where I develop
                features for international HR management systems and build secure, scalable web applications using the MERN stack.
              </p>
              <p className="intro-text">
                Pursuing <span className="highlight">B.Tech in Computer Science</span> from IMS Engineering College (IMSEC),
                Delhi NCR. I'm passionate about building intelligent web applications that solve real-world problems, with expertise
                in full-stack development, machine learning, and data visualization.
              </p>
              <p className="intro-text">
                I've worked on diverse projects ranging from AI-powered health diagnostics to habit tracking platforms,
                participated in national-level hackathons, and published research on Alzheimer's detection using ML.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Skills */}
        <ScrollReveal delay={0.3}>
          <div className="skills-section-detailed">
            <h3 className="subsection-title">Technical Expertise</h3>

            <div className="skill-category-large">
              <h4 className="category-title-large">💻 Languages</h4>
              <div className="skill-items-large">
                {skills.languages.map((skill, i) => (
                  <span key={i} className="skill-badge-large">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skills-grid-two-col">
              <div className="skill-category-large">
                <h4 className="category-title-large">🎨 Frontend</h4>
                <div className="skill-items-large">
                  {skills.frontend.map((skill, i) => (
                    <span key={i} className="skill-badge-large">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-category-large">
                <h4 className="category-title-large">⚙️ Backend</h4>
                <div className="skill-items-large">
                  {skills.backend.map((skill, i) => (
                    <span key={i} className="skill-badge-large">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="skills-grid-two-col">
              <div className="skill-category-large">
                <h4 className="category-title-large">🗄️ Databases</h4>
                <div className="skill-items-large">
                  {skills.databases.map((skill, i) => (
                    <span key={i} className="skill-badge-large">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skill-category-large">
                <h4 className="category-title-large">📊 Data Visualization</h4>
                <div className="skill-items-large">
                  {skills.dataViz.map((skill, i) => (
                    <span key={i} className="skill-badge-large">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="skill-category-large">
              <h4 className="category-title-large">🛠️ Tools & Platforms</h4>
              <div className="skill-items-large">
                {skills.tools.map((skill, i) => (
                  <span key={i} className="skill-badge-large">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-category-large">
              <h4 className="category-title-large">🤖 ML/AI</h4>
              <div className="skill-items-large">
                {skills.mlAi.map((skill, i) => (
                  <span key={i} className="skill-badge-large">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Experience with Certificates */}
        <ScrollReveal delay={0.4}>
          <div className="experience-section">
            <h3 className="subsection-title">Professional Experience</h3>
            <div className="timeline">
              {/* Qorvia */}
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Software Development Engineer Intern (Fullstack)</h4>
                  <p className="company">Qorvia Technologies</p>
                  <p className="duration">June 2025 - Present</p>
                  <ul className="responsibilities">
                    <li>Developed features for an international HR management system, enhancing workflow efficiency by 40%</li>
                    <li>Built and optimized modules for transaction and banking management, improving performance by 50%</li>
                    <li>Worked across the MERN stack to deliver secure, scalable web applications</li>
                    <li>Integrated RESTful APIs, implemented role-based access control, and ensured adherence to Agile development practices</li>
                  </ul>

                  <div className="certificate-section">
                    <a
                      href="/futuristic-portfolio/qorvia-certificate.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certificate-btn"
                    >
                      <span className="cert-icon">🎓</span>
                      <span className="cert-text">View Certificate</span>
                      <span className="cert-glow"></span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Feynn Labs */}
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4>Machine Learning Intern (AI/ML)</h4>
                  <p className="company">Feynn Labs & Services</p>
                  <p className="duration">Feb 2025 - May 2025</p>
                  <ul className="responsibilities">
                    <li>Enhanced data cleaning workflows using Python and Pandas, improving efficiency by 30%</li>
                    <li>Improved EV market dataset segmentation to enable targeted strategies, boosting sales by 20%</li>
                    <li>Optimized ML models for predictive analytics and deployed via Flask APIs for real-time insights</li>
                    <li>Collaborated with cross-functional teams to align AI deliverables with business objectives</li>
                  </ul>

                  <div className="certificate-section">
                    <a
                      href="/futuristic-portfolio/feynn-certificate.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certificate-btn"
                    >
                      <span className="cert-icon">🎓</span>
                      <span className="cert-text">View Certificate</span>
                      <span className="cert-glow"></span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Featured Projects */}
        <ScrollReveal delay={0.5}>
          <div className="projects-showcase">
            <h3 className="subsection-title">Key Projects</h3>
            <div className="projects-detailed-grid">
              {projects.map((project, index) => (
                <div key={index} className="project-detailed-card">
                  <div className="project-image-wrapper">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-detailed-img"
                    />
                  </div>
                  <div className="project-detailed-content">
                    <h4>{project.title}</h4>
                    <p className="project-date">{project.date}</p>
                    <div className="project-tech-tags">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="tech-badge-small">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ul className="project-points">
                      {project.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Achievements */}
        <ScrollReveal delay={0.6}>
          <div className="achievements-section">
            <h3 className="subsection-title">Achievements & Recognition</h3>
            <div className="achievements-detailed-grid">
              {achievements.map((achievement, index) => (
                <div key={index} className="achievement-detailed-card">
                  <div className="achievement-icon-large">🏆</div>
                  <h4>{achievement.title}</h4>
                  <p>{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Education */}
        <ScrollReveal delay={0.7}>
          <div className="education-section">
            <h3 className="subsection-title">Education</h3>
            <div className="education-card-large">
              <div className="education-icon">🎓</div>
              <div className="education-details">
                <h4>Bachelor of Technology in Computer Science</h4>
                <p className="institution">IMS Engineering College (IMSEC)</p>
                <p className="location">Delhi NCR, India</p>
                <p className="year">May 2022 - Aug 2026</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default About
