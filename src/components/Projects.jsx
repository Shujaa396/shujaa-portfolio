import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, BatteryCharging, Building2, GitBranch, ShoppingBag, Waypoints } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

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

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 110 : -110,
    rotateY: direction > 0 ? 16 : -16,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -90 : 90,
    rotateY: direction > 0 ? -13 : 13,
    scale: 0.97,
  }),
}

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

  const changeProject = (nextDirection) => {
    setDirection(nextDirection)
    setActiveIndex((current) => (current + nextDirection + projects.length) % projects.length)
  }

  const selectProject = (index) => {
    if (index === activeIndex) return
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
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
        <div className="projects-carousel-heading">
          <p className="projects-intro">Explore selected web, backend and mobile projects. Move through the collection to see the work, technology and live links.</p>
          <span className="projects-counter" aria-live="polite">
            <strong>{activeProject.number}</strong><span> / 0{projects.length}</span>
          </span>
        </div>

        <div className="projects-carousel" aria-label="Project showcase">
          <div className="projects-carousel-glow" aria-hidden="true" />
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.article
              className="project-card projects-carousel-card"
              key={activeProject.title}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <ProjectVisual type={activeProject.type} Icon={Icon} />
              <div className="project-content">
                <div className="project-meta">
                  <span>PROJECT {activeProject.number}</span>
                  <GitBranch size={14} />
                </div>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
                <div className="project-tags">
                  {activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-card-actions">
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
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="projects-carousel-controls">
          <div className="projects-pagination" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                className={'project-pagination-dot' + (index === activeIndex ? ' is-active' : '')}
                key={project.number}
                type="button"
                onClick={() => selectProject(index)}
                aria-label={'Show project ' + project.number + ': ' + project.title}
                aria-current={index === activeIndex ? 'true' : undefined}
              >
                <span />
              </button>
            ))}
          </div>
          <div className="projects-carousel-buttons">
            <button type="button" className="project-carousel-button" onClick={() => changeProject(-1)} aria-label="Previous project">
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="project-carousel-button project-carousel-next" onClick={() => changeProject(1)} aria-label="Next project">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        <p className="project-link-note">Brightline Facilities is a self-initiated website concept for a fictional business, not a commissioned client project. Other projects link directly to their source repositories.</p>
      </div>
    </section>
  )
}

export default Projects
