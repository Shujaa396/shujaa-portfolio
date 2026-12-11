import { database, readBody, validEmail } from '../lib/firebaseAdmin.js'

export function createReviewHandler({
  getDatabase = database,
  parseBody = readBody,
  isValidEmail = validEmail,
} = {}) {
  return async function handler(req, res) {
    if (req.method === 'GET') {
      try {
        const snapshot = await getDatabase().collection('reviews')
          .where('status', '==', 'approved')
          .get()
        const reviews = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))
        const count = reviews.length
        const average = count
          ? reviews.reduce((total, review) => total + Number(review.rating || 0), 0) / count
          : 0
        return res.status(200).json({ reviews, stats: { count, average } })
      } catch (error) {
        console.error('Review fetch failed:', error)
        return res.status(500).json({ error: 'Reviews are temporarily unavailable.' })
      }
    }

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST')
      return res.status(405).json({ error: 'Method not allowed.' })
    }

    const data = parseBody(req)
    if (String(data.website || '').trim()) return res.status(200).json({ ok: true })

    const displayName = String(data.name || '').trim()
    const email = String(data.email || '').trim().toLowerCase()
    const rating = Number(data.rating)
    const message = String(data.message || '').trim()

    if (displayName.length < 2 || displayName.length > 80 ||
        (email && !isValidEmail(email)) || !Number.isInteger(rating) || rating < 1 || rating > 5 ||
        message.length < 20 || message.length > 1200) {
      return res.status(400).json({ error: 'Please check the review fields and try again.' })
    }

    try {
      const now = new Date().toISOString()
      await getDatabase().collection('reviews').add({
        display_name: displayName, email, rating, message,
        status: 'pending', owner_reply: '',
        created_at: now, updated_at: now,
      })
      return res.status(201).json({ ok: true })
    } catch (error) {
      console.error('Review submission failed:', error)
      return res.status(500).json({ error: 'The review could not be saved. Please try again later.' })
    }
  }
}

export default createReviewHandler()
