import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

const lines = [
  <><span className="code-purple">const</span> solution = {'{'}</>,
  <>&nbsp;&nbsp;focus: <span className="code-green">&apos;Business growth&apos;</span>,</>,
  <>&nbsp;&nbsp;frontend: <span className="code-green">&apos;React&apos;</span>,</>,
  <>&nbsp;&nbsp;backend: <span className="code-green">&apos;APIs + databases&apos;</span>,</>,
  <>&nbsp;&nbsp;delivery: <span className="code-green">&apos;Responsive web&apos;</span>,</>,
  <>{'}'}</>,
]

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-grid container">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="availability"><span className="availability-dot" /> Available for selected web projects</div>
          <p className="eyebrow">FULL-STACK WEB DEVELOPER <span className="eyebrow-rule" /></p>
          <h1>Business websites &amp; web apps <span className="text-gradient">built to move work forward.</span></h1>
          <p className="hero-intro">
            I&apos;m Shujaa Hussain. I build polished websites, practical dashboards and
            reliable backend integrations that help growing businesses win enquiries
            and manage everyday work more easily.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore selected work <ArrowRight size={17} /></a>
            <a className="button button-quiet" href="#contact">Discuss a project <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span>Find me on</span>
            <a href="https://github.com/Shujaa396" target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <FaGithub size={17} /> GitHub
            </a>
            <i />
            <a href="https://linkedin.com/in/syed-shujaa-hussain-69113b289" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <FaLinkedin size={16} /> LinkedIn
            </a>
          </div>
          <div className="hero-proof-strip" aria-label="Development capabilities">
            <span><b>01</b> Frontend + backend</span>
            <span><b>02</b> Responsive by design</span>
            <span><b>03</b> APIs &amp; databases</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
        >
          <div className="visual-glow" />
          <div className="editor-card">
            <div className="editor-topbar">
              <div className="window-dots"><i /><i /><i /></div>
              <span className="editor-tab"><span className="tab-indicator" /> solution.js</span>
              <span className="editor-menu">•••</span>
            </div>
            <div className="editor-content">
              <div className="editor-gutter" aria-hidden="true">01<br />02<br />03<br />04<br />05<br />06<br />07<br />08<br />09</div>
              <pre aria-label="Development approach"><code>
                <span className="code-comment">// built around the business</span>{'\n'}
                {lines.map((line, index) => <span className="code-line" key={index}>{line}{'\n'}</span>)}
                {'\n'}<span className="code-purple">export default</span> solution;
              </code></pre>
            </div>
            <div className="editor-status">
              <span><i /> Ready to build</span>
              <span>React&nbsp;&nbsp; APIs&nbsp;&nbsp; Data</span>
            </div>
          </div>
          <motion.div
            className="floating-note note-top"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="note-icon">&lt;/&gt;</span><span>One connected solution<br /><b>Frontend + backend</b></span>
          </motion.div>
          <motion.div
            className="floating-note note-bottom"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="note-spark">✳</span><span>Built around people<br /><b>Clear user journeys</b></span>
          </motion.div>
          <div className="hero-scroll"><ArrowDown size={14} /> SCROLL TO EXPLORE</div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
