import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import LaptopShowcase from './components/LaptopShowcase.jsx'
import Projects from './components/Projects.jsx'
import DemoShowcase from './components/DemoShowcase.jsx'
import ReviewSection from './components/ReviewSection.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import './App.css'
import './components/PortfolioExtras.css'
import './light-theme.css'
import './apple-motion.css'
import './full-site-3d.css'
import './components/LaptopShowcase.css'
import './portfolio-polish.css'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <LaptopShowcase />
        <Projects />
        <DemoShowcase />
        <ReviewSection />
        <Services />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
