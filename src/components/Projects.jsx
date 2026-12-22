import { motion } from 'framer-motion'
import { ArrowUpRight, BatteryCharging, Building2, GitBranch, ShieldCheck, ShoppingBag, Waypoints } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

const projects = [
  {
    number: '01',
    title: 'CodeMap — Software Dependency Explorer',
    description: 'A Windows desktop tool that analyzes C# source with Roslyn, visualizes directed dependencies, detects cycles with graph algorithms, and stores analysis history in SQLite.',
    tags: ['C#', '.NET 10', 'WPF / XAML', 'Roslyn', 'SQLite'],
    type: 'traffic',
    icon: Waypoints,
    link: 'https://codemap-explorer-shujaa396s-projects.vercel.app',
    linkLabel: 'Explore project website',
    sourceLink: 'https://github.com/Shujaa396/CodeMap',
    downloadLink: 'https://github.com/Shujaa396/CodeMap/releases/tag/v1.0.0',
    github: false,
  },
  {
    number: '02',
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
    number: '03',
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
    number: '04',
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
    number: '05',
    title: 'Brightline Facilities — Website Concept',
    description: 'A responsive commercial cleaning website concept with service information, industry messaging and a quote-enquiry journey.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive design'],
    type: 'facilities',
    icon: Building2,
    link: 'https://brightline.hatchable.site',
    linkLabel: 'View live demo',
    github: false,
  },
  {
    number: '06',
    title: 'ReviewGuard AI — AI-Powered GitHub Action',
    description: 'An open-source Python GitHub Action that reviews pull requests for potential correctness, security, maintainability and testing issues, then posts structured AI-generated findings directly on GitHub.',
    tags: ['Python', 'GitHub Actions', 'LLM API Integration', 'Automated Code Review'],
    type: 'reviewguard',
    icon: ShieldCheck,
    link: 'https://reviewguard-ai-shujaa396s-projects.vercel.app',
    linkLabel: 'Open product website',
    sourceLink: 'https://github.com/Shujaa396/ReviewGuard-AI',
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
      <span className="visual-number">{type === 'cart' ? '02' : type === 'traffic' ? '01 / 03' : type === 'power' ? '04' : '05'}</span>
    </div>
  )
}

function Projects() {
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
        <p className="projects-intro">A selection of web, backend, desktop and mobile projects. Each card links to its source or live project site so you can explore the implementation.</p>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.48, delay: index * 0.07 }}
                whileHover={{ y: -5 }}
              >
                <ProjectVisual type={project.type} Icon={Icon} />
                <div className="project-content">
                  <div className="project-meta"><span>PROJECT {project.number}</span><GitBranch size={14} /></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.github && <FaGithub size={16} />}
                    {project.linkLabel} <ArrowUpRight size={15} />
                  </a>
                  {project.sourceLink && (
                    <a className="project-link" href={project.sourceLink} target="_blank" rel="noopener noreferrer">
                      <FaGithub size={16} /> View source on GitHub <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.downloadLink && (
                    <a className="project-link" href={project.downloadLink} target="_blank" rel="noopener noreferrer">
                      Download Windows release <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
        <p className="project-link-note">Brightline Facilities is a self-initiated website concept for a fictional business, not a commissioned client project. Other projects link directly to their source repositories or live project websites.</p>
      </div>
    </section>
  )
}

export default Projects
