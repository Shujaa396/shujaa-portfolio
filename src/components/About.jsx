import { motion } from 'framer-motion'
import { ArrowDownRight, Blocks, Braces, Lightbulb, MonitorSmartphone } from 'lucide-react'

function About() {
  return (
    <section className="section-shell about-section" id="about">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE ABOUT ME <span className="eyebrow-rule" /></p>
          <h2>From first idea to <span className="text-gradient">working product.</span></h2>
        </div>
        <div className="about-grid">
          <motion.div
            className="about-art"
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="about-art-halo" />
            <div className="about-card">
              <div className="about-card-top"><span>MY APPROACH</span><span className="about-card-index">01 — 03</span></div>
              <div className="orbit orbit-outer"><div className="orbit-dot" /></div>
              <div className="orbit orbit-inner"><div className="orbit-dot" /></div>
              <div className="orbit-core"><Braces size={30} /></div>
              <div className="orbit-label label-idea"><Lightbulb size={15} /> Understand</div>
              <div className="orbit-label label-build"><Blocks size={15} /> Build</div>
              <div className="orbit-label label-refine"><MonitorSmartphone size={15} /> Improve</div>
              <div className="about-card-bottom">
                <span>Understand. Build. Refine.</span>
                <ArrowDownRight size={18} />
              </div>
            </div>
            <span className="art-caption">Practical engineering with care for the details.</span>
          </motion.div>
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <p className="about-lead">I work across the frontend and backend to turn business requirements into useful digital products.</p>
            <p>
              I&apos;m Shujaa Hussain, a full-stack web developer based in Pakistan and
              available for remote collaboration. I build responsive websites,
              interactive web applications and admin dashboards with a focus on
              clarity, usability and maintainable code.
            </p>
            <p>
              My toolkit includes React and JavaScript on the frontend, Node.js,
              Express and REST APIs on the backend, plus Firebase, SQL and MongoDB
              for data-driven features. I like understanding the workflow first,
              then choosing a straightforward solution that fits the actual need.
            </p>
            <div className="about-location"><span className="location-pin" /> Based in Pakistan <span className="about-divider" /> Remote collaboration welcome</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
