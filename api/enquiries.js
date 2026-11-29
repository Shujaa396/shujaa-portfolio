import { database, notifyOwner, readBody, validEmail } from '../lib/firebaseAdmin.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
  const data = readBody(req)
  const name = String(data.name || '').trim()
  const email = String(data.email || '').trim().toLowerCase()
  const businessType = String(data.businessType || '').trim().slice(0, 100)
  const subject = String(data.subject || '').trim()
  const message = String(data.message || '').trim()

  if (name.length < 2 || name.length > 100 || !validEmail(email) ||
      subject.length < 2 || subject.length > 150 ||
      message.length < 20 || message.length > 3000) {
    return res.status(400).json({ error: 'Please check the form fields and try again.' })
  }

  try {
    await database().collection('enquiries').add({
      name, email, business_type: businessType, subject, message,
      status: 'new', created_at: new Date().toISOString(),
    })
    try { await notifyOwner('New portfolio enquiry', `${name}: ${subject}`.slice(0, 180)) } catch (error) {
      console.error('Push notification failed:', error.message)
    }
    return res.status(201).json({ ok: true })
  } catch (error) {
    console.error('Enquiry submission failed:', error.message)
    return res.status(500).json({ error: 'The enquiry could not be saved. Please email directly instead.' })
  }
}
