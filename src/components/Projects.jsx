import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, BatteryCharging, Building2, GitBranch, ShoppingBag, Waypoints } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import '../projects-carousel.css'

const projects = [
  {
    number: '01',
    title: 'Black X Original — E-Commerce Store',
    description: 'A full-stack fashion storefront with product and order APIs, an admin dashboard and a MySQL-backed application layer.',
    tags: ['Node.js', 'Express.js', 'MySQL', 'JavaScript'],
    type: 'cart',
    icon: ShoppingBag,
    link: 'https://github.com/Shujaa396/Web-Engineering-Project',
    linkLabel: 'View source on GitHub',
    github: true,
  },
  {
    number: '02',
    title: 'InventoryHub — Inventory Management',
    description: 'A live inventory management app with Supabase email authentication, PostgreSQL persistence, and database-enforced per-user data isolation using Row Level Security.',
    tags: ['JavaScript', 'Supabase Auth', 'PostgreSQL', 'Row Level Security'],
    type: 'traffic',
    icon: Waypoints,
    link: 'https://inventoryhub-di06v3lha-shujaa396s-projects.vercel.app',
    linkLabel: 'Open live application',
    sourceLink: 'https://github.com/Shujaa396/inventory-management-system',
    github: false,
  },
  {
    number: '03',
    title: 'BatteryGuard — Android App',
    description: 'A Flutter Android app concept exploring battery-level monitoring and device-reported power information.',
    tags: ['Flutter', 'Dart', 'Android'],
    type: 'power',
    icon: BatteryCharging,
    link: 'https://github.com/Shujaa396/BatteryGuard',
    linkLabel: 'View source on GitHub',
    github: true,
  },
  {
    number: '04',
    title: 'Brightline Facilities — Website Concept',
    description: 'A responsive commercial cleaning website concept with service information, industry messaging and a quote-enquiry journey.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive design'],
    type: 'facilities',
    icon: Building2,
    link: 'https://brightline.hatchable.site',
    linkLabel: 'View live demo',
    github: false,
  },
]

function ProjectVisual({ type, Icon }) {
  return (
    <div className={'project-visual project-visual-' + type} aria-hidden="true">
      <div className="visual-grain" />
      {type === 'cart' && (
        <>
          <div className="cart-window">
            <div className="mini-window-head"><i /><i /><i /></div>
            <div className="cart-body">
              <div className="cart-bag"><ShoppingBag size={26} /></div>
              <span className="cart-line long" /><span className="cart-line short" />
              <div className="cart-button-mock"><span /> <b /> <b /></div>
            </div>
          </div>
          <div className="visual-float visual-float-cart"><Icon size={20} /></div>
        </>
      )}
      {type === 'traffic' && (
        <>
          <div className="traffic-map">
            <svg viewBox="0 0 360 180" role="presentation">
              <path d="M22 133 91 89l71 25 74-61 99 30M44 38l53 51-4 57 62 12 81-55 30 43" />
              <path d="M22 133 44 38m118 76 8-66m66 5 51 24m-71 37 37 41" />
            </svg>
            <span className="map-node node-a" /><span className="map-node node-b" /><span className="map-node node-c" /><span className="map-node node-d" />
          </div>
          <div className="visual-float visual-float-traffic"><Icon size={20} /></div>
        </>
      )}
      {type === 'power' && (
        <>
          <div className="phone-mock">
            <div className="phone-speaker" />
            <div className="phone-screen">
              <span className="phone-time">9:41</span>
              <span className="phone-label">Battery level</span>
              <div className="battery-ring"><div><b>82</b><small>%</small></div></div>
              <div className="battery-caption"><span /><i>Power status</i></div>
            </div>
          </div>
          <div className="visual-float visual-float-power"><Icon size={20} /></div>
        </>
      )}
      {type === 'facilities' && (
        <>
          <div className="cart-window">
            <div className="mini-window-head"><i /><i /><i /></div>
            <div className="cart-body">
              <div className="cart-bag"><Building2 size={28} /></div>
              <span className="cart-line long" />
              <span className="cart-line short" />
              <div className="cart-button-mock"><span /><b /><b /></div>
            </div>
          </div>
          <div className="visual-float visual-float-cart"><Icon size={20} /></div>
        </>
      )}
      <span className="visual-number">{projectNumber(type)}</span>
    </div>
  )
}

function projectNumber(type) {
  return type === 'cart' ? '01' : type === 'traffic' ? '02' : type === 'power' ? '03' : '04'
}

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const activeProject = projects[activeIndex]
  const Icon = activeProject.icon

  const goTo = (nextIndex) => {
    const next = (nextIndex + projects.length) % projects.length
    setDirection(next >= activeIndex ? 1 : -1)
    setActiveIndex(next)
  }

  return (
    <section className="section-shell projects-section" id="projects">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">SELECTED WORK <span className="eyebrow-rule" /></p>
            <h2>Built with purpose. <span className="text-gradient">Made to be useful.</span></h2>
          </div>
          <a className="text-link" href="https://github.com/Shujaa396" target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="projects-intro">A selection of web, backend and mobile projects. Explore each slide to see the work, technologies and live or source links.</p>

        <div className="projects-carousel" aria-label="Project showcase carousel">
          <div className="projects-carousel-stage">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.article
                className="projects-carousel-card"
                key={activeProject.title}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 90 : -90, rotateY: direction > 0 ? -9 : 9, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction > 0 ? -90 : 90, rotateY: direction > 0 ? 9 : -9, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 155, damping: 22, mass: 0.85 }}
                whileHover={{ rotateX: -1.5, rotateY: 1.5, z: 18, scale: 1.008 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -65) goTo(activeIndex + 1)
                  if (info.offset.x > 65) goTo(activeIndex - 1)
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <ProjectVisual type={activeProject.type} Icon={Icon} />
                <div className="project-content">
                  <div className="project-meta"><span>PROJECT {activeProject.number} / 0{projects.length}</span><GitBranch size={15} /></div>
                  <h3>{activeProject.title}</h3>
                  <p>{activeProject.description}</p>
                  <div className="project-tags">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="project-link" href={activeProject.link} target="_blank" rel="noopener noreferrer">
                    {activeProject.github && <FaGithub size={16} />}
                    {activeProject.linkLabel} <ArrowUpRight size={15} />
                  </a>
                  {activeProject.sourceLink && (
                    <a className="project-link" href={activeProject.sourceLink} target="_blank" rel="noopener noreferrer">
                      <FaGithub size={16} /> View source on GitHub <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="projects-carousel-controls">
            <div className="projects-carousel-count" aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <span>/ {String(projects.length).padStart(2, '0')}</span>
            </div>
            <div className="projects-carousel-progress" aria-hidden="true">
              <span style={{ width: ((activeIndex + 1) / projects.length * 100) + '%' }} />
            </div>
            <div className="projects-carousel-actions">
              <button className="projects-carousel-arrow" type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous project">
                <ArrowLeft size={17} />
              </button>
              <button className="projects-carousel-arrow" type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next project">
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
          <div className="projects-carousel-dots" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                className="projects-carousel-dot"
                key={project.number}
                type="button"
                aria-label={'Show project ' + (index + 1) + ': ' + project.title}
                aria-current={index === activeIndex ? 'true' : 'false'}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <p className="projects-carousel-hint">Use the arrows, dots or swipe the card to explore projects</p>
        </div>
        <p className="project-link-note">Brightline Facilities is a self-initiated website concept for a fictional business, not a commissioned client project. Other projects link directly to their source repositories.</p>
      </div>
    </section>
  )
}

export default Projects
