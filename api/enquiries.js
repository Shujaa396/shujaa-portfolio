import { database, readBody, validEmail } from '../lib/firebaseAdmin.js'

export function createEnquiryHandler({
  getDatabase = database,
  parseBody = readBody,
  isValidEmail = validEmail,
} = {}) {
  return async function handler(req, res) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return res.status(405).json({ error: 'Method not allowed.' })
    }

    const data = parseBody(req)
    if (String(data.website || '').trim()) return res.status(200).json({ ok: true })

    const name = String(data.name || '').trim()
    const email = String(data.email || '').trim().toLowerCase()
    const businessType = String(data.businessType || '').trim().slice(0, 100)
    const subject = String(data.subject || '').trim()
    const message = String(data.message || '').trim()

    if (name.length < 2 || name.length > 100 || !isValidEmail(email) ||
        subject.length < 2 || subject.length > 150 ||
        message.length < 20 || message.length > 3000) {
      return res.status(400).json({ error: 'Please check the form fields and try again.' })
    }

    try {
      await getDatabase().collection('enquiries').add({
        name, email, business_type: businessType, subject, message,
        status: 'new', created_at: new Date().toISOString(),
      })
      return res.status(201).json({ ok: true })
    } catch (error) {
      console.error('Enquiry submission failed:', error)
      return res.status(500).json({ error: 'The enquiry could not be saved. Please email directly instead.' })
    }
  }
}

export default createEnquiryHandler()
