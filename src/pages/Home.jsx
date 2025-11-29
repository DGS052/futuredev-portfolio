import './Home.css'
import ParticlesBg from 'particles-bg'
import { FaReact, FaNodeJs, FaPython, FaBrain } from 'react-icons/fa'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { useState } from 'react'
import profilePhoto from '../assets/profile.jpeg'

function Home({ setActiveSection }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const x = (clientX / window.innerWidth - 0.5) * 20
    const y = (clientY / window.innerHeight - 0.5) * 20
    setMousePosition({ x, y })
  }

  const handleViewWork = () => {
    setActiveSection('projects')
  }

  return (
    <section id="home" className="home-section" onMouseMove={handleMouseMove}>
      <ParticlesBg type="cobweb" bg={true} color="#00fff7" num={80} />
      <div 
        className="home-content"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="profile-photo-container">
          <div className="photo-rings">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
          </div>
          <div className="photo-wrapper">
            <img 
              src={profilePhoto}
              alt="Swayam Srivastava" 
              className="profile-photo"
            />
            <div className="photo-glow"></div>
          </div>
        </div>

        <h2 className="greeting">Hi, I'm</h2>
        <h1 className="name">Swayam Srivastava</h1>
        <h2 className="title">Software Development Engineer</h2>
        <p className="description">
          Full Stack Developer & AI/ML Enthusiast | Building intelligent web applications with React, Node.js, Python & Machine Learning
        </p>
        
        <div className="stats-container">
          <div className="stat-item">
            <h3>2+</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-item">
            <h3>10+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat-item">
            <h3>5+</h3>
            <p>Technologies</p>
          </div>
        </div>

        <div className="tech-tags">
          <span className="tag">
            <FaReact className="tag-icon" /> React.js
          </span>
          <span className="tag">
            <FaNodeJs className="tag-icon" /> Node.js
          </span>
          <span className="tag">
            <FaPython className="tag-icon" /> Python
          </span>
          <span className="tag">
            <FaBrain className="tag-icon" /> AI/ML
          </span>
        </div>

        <div className="social-links">
          <a href="https://github.com/Swayam12" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/swayamsri12" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaLinkedin />
          </a>
          <a href="mailto:swayamsri05@gmail.com" className="social-icon">
            <FaEnvelope />
          </a>
        </div>

        <button className="cta-button" onClick={handleViewWork}>
          View My Work
        </button>
      </div>
    </section>
  )
}

export default Home
