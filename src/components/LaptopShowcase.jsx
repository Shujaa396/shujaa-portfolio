import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Database, Smartphone } from 'lucide-react'
import './LaptopShowcase.css'

const projects = [
  { number: '01', name: 'Black X Original', type: 'E-commerce platform', stack: 'Node.js · Express · MySQL', tone: 'store' },
  { number: '02', name: 'InventoryHub', type: 'Inventory management', stack: 'REST APIs · Express · JavaScript', tone: 'inventory' },
  { number: '03', name: 'BatteryGuard', type: 'Android application', stack: 'Flutter · Dart', tone: 'mobile' },
]

function LaptopShowcase() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const lidRotation = useTransform(scrollYProgress, [0, 0.12, 0.48], [-88, -72, 0])
  const laptopLift = useTransform(scrollYProgress, [0, 0.45, 0.72, 1], [45, 0, -8, -18])
  const laptopScale = useTransform(scrollYProgress, [0, 0.45, 0.8, 1], [0.82, 1, 1, 0.96])
  const introOpacity = useTransform(scrollYProgress, [0, 0.16, 0.32], [1, 0.65, 0])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.18, 0.4], [1, 0.7, 0])

  return (
    <section className="laptop-showcase" id="interactive-work" ref={sectionRef}>
      <div className="laptop-scroll-track">
        <div className="laptop-sticky-stage">
          <div className="laptop-showcase-heading">
            <motion.div style={{ opacity: introOpacity }}>
              <p className="eyebrow">SELECTED WORK <span className="eyebrow-rule" /></p>
              <h2>My work, <span className="text-gradient">up close.</span></h2>
              <p className="laptop-showcase-copy">A closer look at the web applications, APIs and mobile projects I’ve built.</p>
            </motion.div>
          </div>

          <motion.div className="laptop-scene" style={{ y: laptopLift, scale: laptopScale }}>
            <div className="laptop-aura" />
            <div className="laptop-device">
              <motion.div className="laptop-lid" style={{ rotateX: lidRotation }}>
                <div className="laptop-bezel">
                  <span className="laptop-camera" />
                  <div className="laptop-screen">
                    <div className="laptop-screen-topbar">
                      <span className="laptop-screen-brand"><i /> SHUJAA.DEV</span>
                      <span className="laptop-screen-status">PORTFOLIO / 2026</span>
                    </div>
                    <div className="laptop-screen-content">
                      <div className="laptop-screen-intro">
                        <span>FULL-STACK DEVELOPER</span>
                        <h3>Building useful things<br /><em>for the real world.</em></h3>
                        <p>Web experiences, backend systems and mobile applications.</p>
                      </div>
                      <div className="laptop-screen-projects">
                        {projects.map((project) => (
                          <article className="laptop-project" key={project.number}>
                            <div className={'laptop-project-art ' + project.tone}>
                              {project.tone === 'store' && <Code2 size={23} />}
                              {project.tone === 'inventory' && <Database size={23} />}
                              {project.tone === 'mobile' && <Smartphone size={23} />}
                              <span>{project.number}</span>
                            </div>
                            <div className="laptop-project-copy">
                              <b>{project.name}</b>
                              <small>{project.type}</small>
                              <span>{project.stack}</span>
                            </div>
                            <ArrowUpRight size={15} className="laptop-project-arrow" />
                          </article>
                        ))}
                      </div>
                    </div>
                    <div className="laptop-screen-footer">
                      <span>DESIGNED & BUILT BY SHUJAA HUSSAIN</span>
                      <span>AVAILABLE FOR PROJECTS <i /></span>
                    </div>
                  </div>
                </div>
              </motion.div>
              <div className="laptop-base">
                <div className="laptop-keyboard">
                  {Array.from({ length: 4 }, (_, row) => (
                    <div className="laptop-key-row" key={row}>
                      {Array.from({ length: row === 3 ? 10 : 14 }, (_, key) => <i key={key} />)}
                    </div>
                  ))}
                </div>
                <div className="laptop-trackpad" />
                <div className="laptop-front-notch" />
              </div>
            </div>
            <motion.p className="laptop-scroll-hint" style={{ opacity: hintOpacity }}>
              <span className="laptop-scroll-mouse" /> SCROLL TO OPEN
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default LaptopShowcase
