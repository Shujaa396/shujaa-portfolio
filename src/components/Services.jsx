import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Database, LayoutTemplate, MonitorSmartphone, PanelsTopLeft, ShoppingBag, Wrench } from 'lucide-react'

const services = [
  { title: 'Business website development', description: 'Professional, responsive websites that explain your offer and make it easy for customers to enquire.', icon: PanelsTopLeft },
  { title: 'Website redesign & improvement', description: 'Clearer layouts, stronger calls to action and smoother experiences across desktop and mobile.', icon: MonitorSmartphone },
  { title: 'Custom dashboards & admin panels', description: 'Practical tools for managing products, records, requests and everyday business workflows.', icon: LayoutTemplate },
  { title: 'E-commerce development', description: 'Storefronts, product catalogues, carts and order workflows built around your business.', icon: ShoppingBag },
  { title: 'Backend APIs & integrations', description: 'Application logic, REST APIs, authentication and connections between your tools.', icon: Code2 },
  { title: 'Database & Firebase integration', description: 'Structured data features using Firebase, Firestore, SQL and MongoDB.', icon: Database },
  { title: 'Website maintenance', description: 'Ongoing updates, fixes and refinements to keep your website useful and reliable.', icon: Wrench },
]

function Services() {
  return (
    <section className="section-shell services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">HOW I CAN HELP <span className="eyebrow-rule" /></p>
          <h2>Useful solutions, <span className="text-gradient">built around your business.</span></h2>
          <p className="services-intro">From a first business website to a custom web application, I can help bring the complete solution together.</p>
        </div>
        <div className="services-list">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.a
                className="service-row"
                href="#contact"
                key={service.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ x: 5 }}
              >
                <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="service-icon"><Icon size={19} /></span>
                <span className="service-copy"><b>{service.title}</b><small>{service.description}</small></span>
                <span className="service-arrow"><ArrowUpRight size={18} /></span>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
