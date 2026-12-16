import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, BatteryCharging, Building2, GitBranch, ShoppingBag, Waypoints } from 'lucide-react'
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

function ScrollProjectCard({ project, index, progress }) {
  const start = index / projects.length
  const end = (index + 1) / projects.length
  const input = [Math.max(0, start - 0.1), start + 0.08, end, end + 0.1]
  const y = useTransform(progress, input, [110, 0, -35, -125])
  const scale = useTransform(progress, input, [0.84, 1, 0.96, 0.88])
  const rotateX = useTransform(progress, input, [9, 0, -2, -7])
  const opacity = useTransform(progress, input, [0, 1, 1, 0])
  const Icon = project.icon

  return (
    <motion.article
      className="project-card projects-scroll-card"
      style={{ y, scale, rotateX, opacity, zIndex: projects.length - index }}
    >
      <ProjectVisual type={project.type} Icon={Icon} />
      <div className="project-content">
        <div className="project-meta">
          <span>PROJECT {project.number}</span>
          <GitBranch size={14} />
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-card-actions">
          <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
            {project.github && <FaGithub size={16} />}
            {project.linkLabel} <ArrowUpRight size={15} />
          </a>
          {project.sourceLink && (
            <a className="project-link" href={project.sourceLink} target="_blank" rel="noopener noreferrer">
              <FaGithub size={16} /> View source on GitHub <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function Projects() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section className="section-shell projects-section projects-scroll-section" id="projects" ref={sectionRef}>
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
        <div className="projects-scroll-intro">
          <p className="projects-intro">Scroll to explore selected web, backend and mobile projects. Each project moves into focus as you move down the page.</p>
          <span className="projects-scroll-hint"><span /> SCROLL TO EXPLORE</span>
        </div>
        <div className="projects-scroll-stage">
          <div className="projects-scroll-glow" aria-hidden="true" />
          {projects.map((project, index) => (
            <ScrollProjectCard
              key={project.number}
              project={project}
              index={index}
              progress={scrollYProgress}
            />
          ))}
        </div>
        <p className="project-link-note">Brightline Facilities is a self-initiated website concept for a fictional business, not a commissioned client project. Other projects link directly to their source repositories.</p>
      </div>
    </section>
  )
}

export default Projects
