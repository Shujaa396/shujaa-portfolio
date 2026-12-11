const ANSWERS = [
  { keys: ['who is shujaa', 'introduce shujaa', 'profile', 'background'], text: "Syed Shujaa Hussain is a Pakistan-based Full-Stack Web Developer. He builds responsive websites and web applications across frontend interfaces, backend APIs, databases, and integrations. Portfolio: https://shujaa-portfolio.vercel.app/." },
  { keys: ['experience', 'internship', 'precise tech', 'career', 'employment'], text: "Shujaa has internship experience associated with Precise Tech and has built academic, self-initiated, and portfolio projects across web and software development. His public profile does not specify internship dates, exact responsibilities, or a total number of professional years, so I won't guess. Contact him for details: https://shujaa-portfolio.vercel.app/#contact." },
  { keys: ['years of experience', 'how many years', 'number of years'], text: "A verified total number of professional experience years is not listed in Shujaa's portfolio, so I don't want to give you an inaccurate figure. You can ask him directly: https://shujaa-portfolio.vercel.app/#contact." },
  { keys: ['skills', 'technologies', 'tech stack', 'programming languages', 'frameworks'], text: "Shujaa's listed skills include HTML, CSS, JavaScript, React, Node.js, Express.js, REST APIs, Firebase, Firestore, SQL, MongoDB, Supabase, PostgreSQL, C++, Dart, and Flutter. His work spans frontend, backend, database integration, and Android app development." },
  { keys: ['frontend', 'front end', 'react', 'html', 'css', 'javascript', 'user interface'], text: "For frontend development, Shujaa works with HTML, CSS, JavaScript, and React, focusing on responsive layouts and clear user experiences." },
  { keys: ['backend', 'back end', 'node', 'nodejs', 'express', 'api', 'apis', 'rest api'], text: "Shujaa works with Node.js and Express.js to build backend functionality and REST APIs, and integrates applications with databases and services such as Firebase and Supabase." },
  { keys: ['database', 'sql', 'mongodb', 'firebase', 'firestore', 'supabase', 'postgres', 'postgresql'], text: "His database experience includes SQL, MongoDB, Firebase/Firestore, and Supabase with PostgreSQL. InventoryHub demonstrates Supabase authentication, PostgreSQL persistence, and per-user access controls using Row Level Security." },
  { keys: ['projects', 'project', 'built', 'work samples', 'showcase'], text: "Projects include InventoryHub (inventory management app), Black X Original (e-commerce storefront), BatteryGuard (Flutter/Dart Android app concept), and Brightline Facilities (self-initiated website concept for a fictional cleaning business). Explore them at https://shujaa-portfolio.vercel.app/." },
  { keys: ['inventoryhub', 'inventory hub', 'inventory management', 'row level security', 'rls'], text: "InventoryHub is an inventory management web app with Supabase email authentication, PostgreSQL persistence, and per-user data isolation using Row Level Security. Live demo: https://inventoryhub-hcl72dsqj-shujaa396s-projects.vercel.app/ . Source: https://github.com/Shujaa396/inventory-management-system." },
  { keys: ['black x', 'blackx', 'ecommerce', 'e-commerce', 'online store', 'fashion store'], text: "Black X Original is an e-commerce storefront project with product and order APIs, an admin dashboard, and a MySQL-backed application layer. Source: https://github.com/Shujaa396/Web-Engineering-Project." },
  { keys: ['batteryguard', 'battery guard', 'flutter app', 'dart app', 'android app', 'mobile app'], text: "BatteryGuard is a Flutter/Dart Android app concept exploring battery-level monitoring and device-reported power information. Source: https://github.com/Shujaa396/BatteryGuard." },
  { keys: ['brightline', 'facilities', 'cleaning website', 'commercial cleaning'], text: "Brightline Facilities is a responsive commercial-cleaning website concept. It is a self-initiated concept for a fictional business, not a commissioned client project. Demo: https://brightline.hatchable.site." },
  { keys: ['services', 'offer', 'website development', 'web development', 'redesign', 'dashboard', 'maintenance'], text: "Shujaa's listed services include business website development, website redesigns, custom dashboards and admin panels, e-commerce development, backend APIs and integrations, database/Firebase integration, and website maintenance. Scope is discussed individually." },
  { keys: ['hire', 'contact', 'work with', 'get in touch', 'available', 'freelance', 'collaborate'], text: "To discuss a project or hiring opportunity, email Shujaa directly at webshujaa396@gmail.com or use the contact form at https://shujaa-portfolio.vercel.app/#contact. Portfolio: https://shujaa-portfolio.vercel.app/ . GitHub: https://github.com/Shujaa396." },
  { keys: ['github', 'source code', 'repositories', 'repo'], text: "Explore Shujaa's public repositories: https://github.com/Shujaa396." },
  { keys: ['linkedin', 'connect'], text: "Connect with Shujaa on LinkedIn: https://linkedin.com/in/syed-shujaa-hussain-69113b289." },
  { keys: ['education', 'university', 'college', 'study', 'student', 'degree', 'academic'], text: "Shujaa's academic work includes software and computing projects at Sir Syed CASE Institute of Technology. His portfolio assistant does not have a confirmed degree title or graduation date, so it won't invent those details. Contact: https://shujaa-portfolio.vercel.app/#contact." },
  { keys: ['location', 'where is he', 'country', 'pakistan', 'remote'], text: "Shujaa is based in Pakistan and is open to remote collaboration." },
  { keys: ['price', 'pricing', 'cost', 'rate', 'charges', 'budget', 'how much'], text: "Pricing depends on the project's requirements, pages, functionality, and integrations. Shujaa does not publish fixed rates. Share your requirements at https://shujaa-portfolio.vercel.app/#contact to discuss a quote." }
]
const STOP = new Set(['the','and','for','with','his','him','are','was','what','who','how','can','does','about','tell','please','your','you','does','did','is','he','a','an','to','of','in'])
function normalize(s) { return s.toLowerCase().replace(/[^a-z0-9+.#\\s-]/g, ' ').replace(/\\s+/g, ' ').trim() }
function answerFor(question) {
  const q = normalize(question)
  const words = new Set(q.split(' ').filter(w => w.length > 2 && !STOP.has(w)))
  let winner = null, high = 0
  for (const item of ANSWERS) {
    let score = 0
    for (const key of item.keys) {
      const k = normalize(key)
      if (q.includes(k)) score = Math.max(score, k.includes(' ') ? 2 + k.split(' ').length : 5)
      else {
        const parts = k.split(' ').filter(w => w.length > 2 && !STOP.has(w))
        const overlap = parts.filter(w => words.has(w)).length
        if (overlap) score = Math.max(score, 4 * overlap / Math.max(parts.length, 1))
      }
    }
    if (score > high) { high = score; winner = item }
  }
  return high >= 1.6 ? winner.text : null
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0')
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed.' }) }
  const origin = req.headers.origin, host = req.headers.host
  if (origin && host) {
    try { if (new URL(origin).host !== host) return res.status(403).json({ error: 'Request origin not allowed.' }) }
    catch { return res.status(403).json({ error: 'Request origin not allowed.' }) }
  }
  const body = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body) } catch { return {} } })() : (req.body || {})
  const list = Array.isArray(body.messages) ? body.messages : []
  const last = [...list].reverse().find(m => m && m.role === 'user' && typeof m.content === 'string')
  const question = last?.content.trim().slice(0, 1200)
  if (!question) return res.status(400).json({ error: 'Please enter a question about Shujaa.' })
  const reply = answerFor(question) || "I'm Meet Shujaa, a portfolio assistant focused on Shujaa Hussain. I can answer questions about his background, experience, skills, projects, services, and professional contact details. I don't have a prepared answer for that question yet. Please try another portfolio-related question or contact Shujaa at https://shujaa-portfolio.vercel.app/#contact."
  return res.status(200).json({ reply })
}
