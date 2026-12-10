import { motion } from 'framer-motion'
import { Braces, Code2, Database, Server, Smartphone } from 'lucide-react'

const groups = [
  { title: 'Frontend development', description: 'Responsive interfaces and clear, accessible user journeys.', icon: Code2, skills: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'Backend development', description: 'Application logic, integrations and structured APIs.', icon: Server, skills: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases & cloud', description: 'Data-driven features and practical backend services.', icon: Database, skills: ['Firebase', 'Firestore', 'SQL', 'MongoDB'] },
  { title: 'Programming & mobile', description: 'Programming fundamentals and cross-platform app development.', icon: Braces, skills: ['C++', 'Dart', 'Flutter'] },
]

function Skills() {
  return (
    <section className="section-shell skills-section" id="skills">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">TOOLS OF THE TRADE <span className="eyebrow-rule" /></p>
            <h2>Full-stack skills, <span className="text-gradient">practical tools.</span></h2>
          </div>
          <p className="section-aside">The technologies I use to build complete web experiences—from the interface to the data behind it.</p>
        </div>
        <div className="skills-grid">
          {groups.map((group, index) => {
            const Icon = group.icon
            return (
              <motion.article
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card-head">
                  <span className={'skill-icon skill-icon-' + index}><Icon size={20} /></span>
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
