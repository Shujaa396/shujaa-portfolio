import { ArrowUpRight, Building2, Coffee, HeartPulse, Home, Scissors, Users } from 'lucide-react'

const demos = [
  { title: 'Recruitment & Staffing', type: 'Recruitment agency website', description: 'A professional recruitment concept with employer enquiries, candidate pathways, sector pages and clear calls to action.', href: '/demos/recruitment/', icon: Users, tone: 'recruitment', tags: ['Employer leads', 'Candidate journey', 'Hiring'] },
  { title: 'Healthcare & Dental', type: 'Clinic website', description: 'A calm, trust-focused clinic experience with services, practitioner information, appointment requests and clear contact details.', href: '/demos/clinic/', icon: HeartPulse, tone: 'clinic', tags: ['Appointments', 'Services', 'Patient-first'] },
  { title: 'Restaurants & Cafés', type: 'Restaurant website', description: 'A menu-led restaurant concept with featured dishes, opening hours, location details and table enquiry calls to action.', href: '/demos/restaurant/', icon: Coffee, tone: 'restaurant', tags: ['Menu', 'Reservations', 'Mobile-first'] },
  { title: 'Cleaning & Facilities', type: 'Service business website', description: 'A professional facilities website designed to turn service information into clear quote requests and qualified enquiries.', href: '/demos/cleaning/', icon: Building2, tone: 'cleaning', tags: ['Services', 'Quote requests', 'B2B'] },
  { title: 'Real Estate', type: 'Property website', description: 'A property discovery concept with featured listings, property details, search filters and viewing enquiries.', href: '/demos/real-estate/', icon: Home, tone: 'property', tags: ['Listings', 'Property details', 'Lead capture'] },
  { title: 'Salons & Beauty', type: 'Salon website', description: 'An elegant salon concept with treatment menus, stylist highlights, opening times and booking enquiries.', href: '/demos/salon/', icon: Scissors, tone: 'salon', tags: ['Treatments', 'Bookings', 'Brand-led'] },
]

function DemoShowcase() {
  return (
    <section className="section-shell demos-section" id="demos">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">INDUSTRY-SPECIFIC CONCEPTS <span className="eyebrow-rule" /></p>
            <h2>Designed around <span className="text-gradient">the business.</span></h2>
          </div>
          <p className="section-aside">Explore self-initiated website concepts for different industries. These are sample designs, not claimed client commissions.</p>
        </div>
        <div className="demo-grid">
          {demos.map((demo, index) => {
            const Icon = demo.icon
            return (
              <article className="demo-card" key={demo.href}>
                <div className={'demo-preview demo-preview-' + demo.tone}>
                  <div className="demo-preview-top"><span /><span /><span /><small>CONCEPT / {String(index + 1).padStart(2, '0')}</small></div>
                  <div className="demo-preview-content">
                    <div className="demo-preview-mark"><Icon size={22} /></div>
                    <b>{demo.title}</b>
                    <i />
                    <i />
                    <div className="demo-preview-button">Explore concept</div>
                  </div>
                  <span className="demo-preview-watermark">SAMPLE WEBSITE</span>
                </div>
                <div className="demo-card-copy">
                  <div className="demo-card-meta"><span>{demo.type}</span><span>Concept demo</span></div>
                  <h3>{demo.title}</h3>
                  <p>{demo.description}</p>
                  <div className="demo-tags">{demo.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a className="demo-link" href={demo.href} target="_blank" rel="noreferrer">View website demo <ArrowUpRight size={15} /></a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default DemoShowcase
