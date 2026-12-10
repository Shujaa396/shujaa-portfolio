import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

const contactEmail = 'webshujaa396@gmail.com'
const API = '/api'

function Contact() {
  const [feedback, setFeedback] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setSending(true)
    setFeedback('')
    try {
      const response = await fetch(API + '/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          businessType: data.get('businessType'),
          subject: data.get('subject'),
          message: data.get('message'),
          website: data.get('website'),
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Your message could not be sent.')
      form.reset()
      setFeedback('Your message has been received. I will get back to you as soon as possible.')
    } catch (error) {
      setFeedback(error.message || 'Something went wrong. Please email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section-shell contact-section" id="contact">
      <div className="container">
        <div className="contact-banner">
          <div className="contact-banner-glow" />
          <div className="contact-banner-copy">
            <p className="eyebrow">HAVE A PROJECT IN MIND? <span className="eyebrow-rule" /></p>
            <h2>Make your next website <span className="text-gradient">work harder.</span></h2>
            <p>Tell me what your business needs. We can discuss the right website, web application or improvement—without a long sales process.</p>
          </div>
          <a className="button button-primary contact-banner-button" href={'mailto:' + contactEmail + '?subject=' + encodeURIComponent('Business website or web app enquiry')}>
            Discuss your project <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="contact-grid">
          <motion.div className="contact-details" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            <p className="eyebrow">GET IN TOUCH <span className="eyebrow-rule" /></p>
            <h3>Tell me what you want to improve.</h3>
            <p className="contact-details-copy">Share a little about your business and what you need. I&apos;ll review the brief and respond with a practical next step.</p>
            <a className="contact-detail" href={'mailto:' + contactEmail}>
              <span className="detail-icon"><Mail size={18} /></span>
              <span><small>Email me</small><b>{contactEmail}</b></span>
              <ArrowUpRight size={15} />
            </a>
            <div className="contact-detail contact-location">
              <span className="detail-icon"><MapPin size={18} /></span>
              <span><small>Location</small><b>Pakistan · Remote projects</b></span>
            </div>
            <div className="contact-social-links">
              <a href="https://github.com/Shujaa396" target="_blank" rel="noreferrer"><FaGithub size={17} /> GitHub</a>
              <a href="https://linkedin.com/in/syed-shujaa-hussain-69113b289" target="_blank" rel="noreferrer"><FaLinkedin size={17} /> LinkedIn</a>
            </div>
          </motion.div>
          <motion.form className="contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: 0.08 }}>
            <div className="form-heading"><span>Tell me about your project</span><span className="form-required">* Required fields</span></div>
            <p className="form-disclaimer">Your message is securely saved to the website inbox. Your email address is only visible to the site owner.</p>
            <div className="form-row">
              <label>Name <span>*</span><input type="text" name="name" autoComplete="name" placeholder="Your name" required maxLength="100" /></label>
              <label>Email <span>*</span><input type="email" name="email" autoComplete="email" placeholder="you@example.com" required maxLength="254" /></label>
            </div>
            <label>Business type
              <select name="businessType" defaultValue="">
                <option value="">Choose an industry (optional)</option>
                <option>Recruitment / Staffing</option><option>Healthcare / Dental</option><option>Restaurant / Café</option><option>Cleaning / Facilities</option><option>Real Estate</option><option>Salon / Beauty</option><option>Other</option>
              </select>
            </label>
            <label>Subject <span>*</span><input type="text" name="subject" placeholder="What would you like to improve?" required maxLength="150" /></label>
            <label>Message <span>*</span><textarea name="message" rows="5" placeholder="Tell me a little about your business and project..." required minLength="20" maxLength="3000" /></label>
            <label className="review-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label>
            <button type="submit" className="button button-primary form-submit" disabled={sending}>{sending ? 'Sending…' : 'Send project enquiry'} <Send size={16} /></button>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </motion.form>
        </div>
        <p className="contact-note">Prefer email? Write to <a href={'mailto:' + contactEmail}>{contactEmail}</a> directly.</p>
      </div>
    </section>
  )
}

export default Contact
