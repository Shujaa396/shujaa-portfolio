import { useEffect, useRef, useState } from 'react'
import { motion, useTransform, useScroll } from 'framer-motion'
import { ArrowUpRight, ShoppingBag, Boxes, Smartphone, Building2 } from 'lucide-react'
import './LaptopShowcase.css'

const projects = [
  { number:'01', name:'Black X Original', category:'E-COMMERCE · FULL-STACK', description:'A complete online store experience with product browsing, cart flow and a custom backend.', tech:'Node.js  /  Express  /  MySQL', kind:'commerce', link:'https://github.com/Shujaa396/Web-Engineering-Project', label:'VIEW PROJECT' },
  { number:'02', name:'InventoryHub', category:'INVENTORY · API DEVELOPMENT', description:'A practical inventory management system with structured APIs and a responsive management interface.', tech:'Node.js  /  Express  /  REST APIs', kind:'inventory', link:'https://github.com/Shujaa396/inventory-management-system', label:'VIEW PROJECT' },
  { number:'03', name:'BatteryGuard', category:'MOBILE · FLUTTER', description:'An Android application concept for monitoring battery level and device battery information.', tech:'Flutter  /  Dart  /  Android', kind:'mobile', link:'https://github.com/Shujaa396/BatteryGuard', label:'VIEW PROJECT' },
  { number:'04', name:'Brightline Facilities', category:'BUSINESS WEBSITE · LIVE DEMO', description:'A responsive facilities website concept designed to present services clearly and turn visits into enquiries.', tech:'HTML  /  CSS  /  JavaScript', kind:'business', link:'https://brightline.hatchable.site', label:'OPEN LIVE DEMO' },
]

function ScreenArtwork({ kind }) {
  if (kind === 'commerce') return <div className="screen-art commerce-art">
    <div className="art-nav"><b>BLACK X.</b><span>NEW ARRIVALS　 MEN　 WOMEN　 ACCESSORIES</span><i>⌕　 BAG (0)</i></div>
    <div className="commerce-hero"><div><small>THE NEW COLLECTION</small><strong>BUILT FOR<br/>YOUR EVERYDAY.</strong><span>Explore the latest collection</span><button>SHOP NOW ↗</button></div><div className="commerce-product"><div className="hoodie-shape"/><span>ESSENTIAL / 001</span></div></div>
    <div className="art-bottom"><span>FEATURED COLLECTION</span><span>01 — 04</span></div>
  </div>
  if (kind === 'inventory') return <div className="screen-art inventory-art">
    <aside className="inventory-sidebar"><b>◈ INVENTORYHUB</b><span className="active">▦　Overview</span><span>▤　Products</span><span>⇅　Stock levels</span><span>▧　Reports</span><small>WORKSPACE</small><span>⚙　Settings</span></aside>
    <div className="inventory-main"><div className="inventory-top"><span>Overview / Dashboard</span><b>●　Admin</b></div><h3>Inventory overview</h3><p>Monitor your stock and business activity.</p><div className="inventory-stats"><div><small>Total products</small><b>1,248</b><i>↗ 12.8%</i></div><div><small>In stock</small><b>1,086</b><i>↗ 8.2%</i></div><div><small>Low stock</small><b>24</b><i className="warning">Needs attention</i></div></div><div className="inventory-chart"><b>Stock movement</b><div className="chart-bars">{[34,54,42,68,49,78,60,90,66,75,53,84].map((h,i)=><i key={i} style={{height:h+'%'}}/>)}</div></div></div>
  </div>
  if (kind === 'mobile') return <div className="screen-art mobile-art"><div className="mobile-copy"><small>BATTERYGUARD / ANDROID</small><strong>Your device.<br/>Under control.</strong><p>A cleaner way to understand your battery.</p><span>FLUTTER · DART</span></div><div className="phone-frame"><div className="phone-island"/><small>Battery health</small><b>Good</b><div className="battery-ring"><strong>86<small>%</small></strong></div><span>Battery level</span><div className="phone-stat"><i/> Temperature <b>31°C</b></div><div className="phone-stat"><i/> Status <b>Charging</b></div></div></div>
  return <div className="screen-art business-art"><div className="business-nav"><b>BRIGHTLINE<span>.</span></b><span>HOME　 SERVICES　 ABOUT　 CONTACT</span><button>GET A QUOTE ↗</button></div><div className="business-hero"><small>FACILITIES THAT WORK FOR YOU</small><strong>A cleaner space.<br/><em>A better business.</em></strong><p>Professional cleaning and facilities support, built around your workplace.</p><button>EXPLORE OUR SERVICES　↗</button></div><div className="business-cards"><span>01　 COMMERCIAL CLEANING</span><span>02　 FACILITIES SUPPORT</span><span>03　 TAILORED SERVICES</span></div></div>
}

function LaptopShowcase() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target:sectionRef, offset:['start start','end end'] })
  const lid = useTransform(scrollYProgress,[0,.34],[0,-108])
  const laptopY = useTransform(scrollYProgress,[0,.35,.75,1],[90,0,-12,-25])
  const scale = useTransform(scrollYProgress,[0,.35,.8,1],[.78,1,1,1.02])
  const introOpacity = useTransform(scrollYProgress,[0,.12,.26],[1,1,0])

  // Use the real document scroll position for project selection. This avoids
  // stale motion-value callbacks and updates in both scroll directions.
  useEffect(() => {
    const updateProject = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight)
      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance))
      const next = Math.min(3, Math.floor(progress * 4))
      setActive(current => current === next ? current : next)
    }
    updateProject()
    window.addEventListener('scroll', updateProject, { passive:true })
    window.addEventListener('resize', updateProject)
    return () => {
      window.removeEventListener('scroll', updateProject)
      window.removeEventListener('resize', updateProject)
    }
  }, [])
  const current = projects[active]

  return <section className="laptop-showcase" id="interactive-work" ref={sectionRef}>
    <div className="laptop-scroll-track">
      <div className="laptop-sticky-stage">
        <motion.div className="laptop-heading" style={{opacity:introOpacity}}>
          <span className="laptop-eyebrow">SELECTED WORK · IN MOTION</span>
          <h2>Products that ship,<br/><em>opened up.</em></h2>
          <p>Scroll to open the laptop and explore the projects I've built.</p>
        </motion.div>
        <motion.div className="laptop-assembly" style={{y:laptopY,scale}}>
          <div className="laptop-glow"/>
          <div className="laptop-hardware">
            <motion.div className="laptop-display" style={{rotateX:lid}}>
              <div className="display-shell">
                <div className="display-camera"/>
                <div className="display-glass">
                  <div className="display-browser">
                    <div className="browser-controls"><i/><i/><i/></div>
                    <div className="browser-address"><span>◈</span> shujaa-portfolio.vercel.app</div>
                    <div className="browser-actions">↻　⋯</div>
                  </div>
                  <motion.div className="display-project" key={current.kind} initial={{opacity:0,scale:.985}} animate={{opacity:1,scale:1}} transition={{duration:.38,ease:[.2,.7,.2,1]}}>
                    <ScreenArtwork kind={current.kind}/>
                  </motion.div>
                </div>
              </div>
            </motion.div>
            <div className="laptop-keyboard-deck">
              <div className="deck-keys">
                {Array.from({length:5},(_,r)=><div className="deck-key-row" key={r}>{Array.from({length:r===4?12:15},(_,k)=><i key={k}/>)}</div>)}
              </div>
              <div className="deck-trackpad"/>
              <div className="deck-lip"/>
            </div>
          </div>
          <div className="laptop-caption">
            <div className="laptop-caption-copy"><span>{current.number} / 04　 ·　 {current.category}</span><h3>{current.name}</h3><p>{current.description}</p><small>{current.tech}</small></div>
            <a href={current.link} target="_blank" rel="noreferrer">{current.label} <ArrowUpRight size={16}/></a>
          </div>
          <div className="laptop-pagination">{projects.map((p,i)=><span key={p.number} className={i===active?'active':''}/>)}</div>
          <div className="laptop-scroll-cue"><span/> KEEP SCROLLING TO EXPLORE</div>
        </motion.div>
      </div>
    </div>
  </section>
}

export default LaptopShowcase
