import { motion } from 'framer-motion'
import { ArrowUpRight, Clapperboard, Play, Shield } from 'lucide-react'
import './DoomsdaySection.css'

const featuredCast = [
  ['Robert Downey Jr.', 'Victor von Doom'],
  ['Chris Evans', 'Steve Rogers'],
  ['Chris Hemsworth', 'Thor'],
  ['Pedro Pascal', 'Reed Richards'],
  ['Vanessa Kirby', 'Sue Storm'],
  ['Florence Pugh', 'Yelena Belova'],
]

function DoomsdaySection() {
  return (
    <section className="doomsday-section" id="doomsday">
      <div className="doomsday-shell">
        <motion.div
          className="doomsday-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
        >
          <span className="doomsday-kicker"><span /> A CINEMATIC UNIVERSE</span>
          <p className="doomsday-eyebrow">THE MULTIVERSE WILL COLLIDE</p>
          <h2>AVENGERS:<br /><span>DOOMSDAY</span></h2>
          <p className="doomsday-intro">
            Three universes. One looming threat. The heroes of the multiverse face their darkest hour.
          </p>
          <div className="doomsday-actions">
            <a className="doomsday-primary" href="https://www.youtube.com/watch?v=irVNGjRFZGk" target="_blank" rel="noreferrer">
              <Play size={16} fill="currentColor" /> Watch official trailer
            </a>
            <a className="doomsday-secondary" href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noreferrer">
              Official movie page <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="doomsday-meta">
            <span><Clapperboard size={15} /> MARVEL STUDIOS</span>
            <span>IN THEATERS · DECEMBER 18, 2026</span>
          </div>
        </motion.div>

        <motion.div
          className="doomsday-trailer"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <div className="doomsday-trailer-top">
            <span><span className="doomsday-live-dot" /> OFFICIAL TRAILER</span>
            <span>MARVEL ENTERTAINMENT</span>
          </div>
          <div className="doomsday-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/irVNGjRFZGk"
              title="Avengers: Doomsday official trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="doomsday-trailer-caption">
            <span>THE FINAL TRAILER</span>
            <span>3 UNIVERSES · 1 DESTINY</span>
          </div>
        </motion.div>

        <div className="doomsday-cast">
          <div className="doomsday-cast-heading">
            <div>
              <p className="doomsday-eyebrow">THE LINEUP</p>
              <h3>Legends. Heroes. <span>One Doom.</span></h3>
            </div>
            <a href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noreferrer">
              Full cast <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="doomsday-cast-grid">
            {featuredCast.map(([actor, role], index) => (
              <motion.div
                className="doomsday-cast-card"
                key={actor}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <span className="doomsday-cast-index">0{index + 1}</span>
                <strong>{actor}</strong>
                <span>{role}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="doomsday-notice">
          <Shield size={16} />
          <p>This page features the official trailer and links to Disney's movie information. The full film is not hosted here.</p>
        </div>
      </div>
    </section>
  )
}

export default DoomsdaySection
