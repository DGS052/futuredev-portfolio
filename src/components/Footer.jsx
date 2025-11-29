import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-text">
          <p>Designed & Built by <span className="highlight">Swayam Srivastava</span></p>
          <p className="footer-subtitle">Full Stack Developer & AI/ML Enthusiast</p>
        </div>
        
        <div className="footer-links">
          <a href="mailto:swayam405@gmail.com" target="_blank" rel="noopener noreferrer">
            📧 Email
          </a>
          <a href="https://www.linkedin.com/in/swayamsri12" target="_blank" rel="noopener noreferrer">
            🔗 LinkedIn
          </a>
          <a href="https://github.com/Swayam12" target="_blank" rel="noopener noreferrer">
            💻 GitHub
          </a>
        </div>
        
        <p className="copyright">© 2025 Swayam Srivastava. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
