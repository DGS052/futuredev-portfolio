import './Contact.css'
import ScrollReveal from '../components/ScrollReveal'
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa'
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all required fields')
      setTimeout(() => setStatus(''), 3000)
      return
    }

    // Success message (actual submission would go here)
    setStatus('Message sent successfully! 🚀')
    setTimeout(() => setStatus(''), 3000)
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "swayamsri05@gmail.com",
      link: "mailto:swayamsri05@gmail.com"
    },
    {
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "linkedin.com/in/swayamsri12",
      link: "https://www.linkedin.com/in/swayamsri12"
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/Swayam12",
      link: "https://github.com/Swayam12"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Location",
      value: "Delhi NCR, India",
      link: null
    }
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="contact-background">
        <div className="contact-glow contact-glow-1"></div>
        <div className="contact-glow contact-glow-2"></div>
      </div>

      <div className="contact-container">
        <ScrollReveal>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Let's collaborate on your next project</p>
        </ScrollReveal>
        
        <div className="contact-content">
          <ScrollReveal delay={0.2}>
            <div className="contact-info">
              <h3 className="info-title">Contact Information</h3>
              <p className="info-description">
                Feel free to reach out through any of these channels. I'm always open to discussing new projects and opportunities.
              </p>

              <div className="info-cards">
                {contactInfo.map((info, index) => (
                  <div key={index} className="info-card">
                    <div className="info-icon">{info.icon}</div>
                    <div className="info-details">
                      <h4>{info.title}</h4>
                      {info.link ? (
                        <a href={info.link} target="_blank" rel="noopener noreferrer">
                          {info.value}
                        </a>
                      ) : (
                        <p>{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="contact-form-wrapper">
              <h3 className="form-title">Send a Message</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name *" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Your Email *" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <input 
                    type="text" 
                    name="subject"
                    placeholder="Subject" 
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <textarea 
                    name="message"
                    placeholder="Your Message *" 
                    rows="5" 
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-btn">
                  Send Message
                </button>

                {status && (
                  <div className={`status-message ${status.includes('successfully') ? 'success' : 'error'}`}>
                    {status}
                  </div>
                )}
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
