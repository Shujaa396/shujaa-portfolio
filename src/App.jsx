import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import DoomsdaySection from './components/DoomsdaySection.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import DemoShowcase from './components/DemoShowcase.jsx'
import ReviewSection from './components/ReviewSection.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import MeetShujaa from './components/MeetShujaa.jsx'
import FloatingMeetShujaa from './components/FloatingMeetShujaa.jsx'
import './App.css'
import './components/PortfolioExtras.css'
import './light-theme.css'
import './apple-motion.css'
import './full-site-3d.css'
import './portfolio-polish.css'
import './editorial-tech-theme.css'
import './projects-carousel.css'

function App() {
  const isMeetPage = window.location.pathname.replace(/\/+$/, '') === '/meet-shujaa'

  if (isMeetPage) return <MeetShujaa />

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <DoomsdaySection />
        <About />
        <Skills />
        <Projects />
        <DemoShowcase />
        <ReviewSection />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingMeetShujaa />
    </MotionConfig>
  )
}

export default App
