import './App.css'
import ParticlesBg from 'particles-bg'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="app">
      <ParticlesBg type="cobweb" bg={true} color="#00fff7" num={100} />
      <CustomCursor />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <div className="content-wrapper">
        {activeSection === 'home' && <Home setActiveSection={setActiveSection} />}
        {activeSection === 'about' && <About />}
        {activeSection === 'projects' && <Projects />}
        {activeSection === 'contact' && <Contact />}
      </div>
      
      <Footer />
    </div>
  )
}

export default App
