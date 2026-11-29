import { database, notifyOwner, readBody, validEmail } from '../lib/firebaseAdmin.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
  const data = readBody(req)
  const displayName = String(data.name || '').trim()
  const email = String(data.email || '').trim().toLowerCase()
  const rating = Number(data.rating)
  const message = String(data.message || '').trim()

  if (displayName.length < 2 || displayName.length > 80 ||
      (email && !validEmail(email)) || !Number.isInteger(rating) || rating < 1 || rating > 5 ||
      message.length < 20 || message.length > 1200) {
    return res.status(400).json({ error: 'Please check the review fields and try again.' })
  }

  try {
    await database().collection('reviews').add({
      display_name: displayName, email, rating, message,
      status: 'pending', owner_reply: '',
      created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    })
    try { await notifyOwner('New portfolio review', `${displayName} submitted a ${rating}-star review.`) } catch (error) {
      console.error('Push notification failed:', error.message)
    }
    return res.status(201).json({ ok: true })
  } catch (error) {
    console.error('Review submission failed:', error.message)
    return res.status(500).json({ error: 'The review could not be saved. Please try again later.' })
  }
}
