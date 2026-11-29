import { useEffect, useState } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'

const API = 'https://shujaa-portfolio.hatchable.site/api'

function ReviewSection() {
  const [reviews, setReviews] = useState([])
  const [stats, setStats] = useState({ count: 0, average: 0 })
  const [rating, setRating] = useState(5)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')

  async function loadReviews() {
    try {
      const response = await fetch(API + '/reviews')
      if (!response.ok) throw new Error('Reviews are temporarily unavailable.')
      const data = await response.json()
      setReviews(data.reviews || [])
      setStats(data.stats || { count: 0, average: 0 })
    } catch {
      setFeedback('The review service is being connected. Please check back shortly.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadReviews() }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setSending(true)
    setFeedback('')
    try {
      const response = await fetch(API + '/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          rating,
          message: data.get('message'),
          website: data.get('website'),
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Your review could not be submitted.')
      form.reset()
      setRating(5)
      setFeedback('Thank you! Your review has been received and will appear after approval.')
    } catch (error) {
      setFeedback(error.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section-shell reviews-section" id="reviews">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">CLIENT FEEDBACK <span className="eyebrow-rule" /></p>
            <h2>Trust is built <span className="text-gradient">together.</span></h2>
          </div>
          <div className="review-score">
            <strong>{stats.count ? stats.average.toFixed(1) : '—'}</strong>
            <span className="review-stars" aria-label="Average rating">
              {[1, 2, 3, 4, 5].map(n => <Star key={n} size={14} fill={stats.count && n <= Math.round(stats.average) ? 'currentColor' : 'none'} />)}
            </span>
            <small>{stats.count} approved {stats.count === 1 ? 'review' : 'reviews'}</small>
          </div>
        </div>
        <div className="reviews-layout">
          <div className="review-list">
            {loading && <p className="review-empty">Loading reviews…</p>}
            {!loading && reviews.length === 0 && <div className="review-empty"><Star size={22} /><b>Be the first to leave feedback.</b><span>Only genuine visitor reviews approved by the site owner are displayed here.</span></div>}
            {reviews.map(review => (
              <article className="review-card" key={review.id}>
                <div className="review-card-stars">{[1, 2, 3, 4, 5].map(n => <Star key={n} size={13} fill={n <= review.rating ? 'currentColor' : 'none'} />)}</div>
                <p>{review.message}</p>
                <div className="review-author"><b>{review.display_name}</b><span>{new Date(review.created_at).toLocaleDateString()}</span></div>
                {review.owner_reply && <div className="owner-reply"><b>Reply from Shujaa</b><p>{review.owner_reply}</p></div>}
              </article>
            ))}
          </div>
          <form className="review-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>Share your experience</span><span className="form-required">* Required fields</span></div>
            <p className="review-form-copy">Feedback is welcome. Reviews are checked before appearing publicly.</p>
            <label>Your name<input name="name" required minLength="2" maxLength="80" placeholder="Your name" /></label>
            <label>Email <small>(optional, never shown publicly)</small><input name="email" type="email" maxLength="254" placeholder="you@example.com" /></label>
            <div className="rating-picker"><span>Your rating</span><div role="group" aria-label="Choose a rating">{[1, 2, 3, 4, 5].map(n => <button key={n} type="button" className={n <= rating ? 'selected' : ''} aria-label={n + ' stars'} onClick={() => setRating(n)}><Star size={22} fill={n <= rating ? 'currentColor' : 'none'} /></button>)}</div></div>
            <label>Your review<textarea name="message" required minLength="20" maxLength="1200" rows="4" placeholder="Tell visitors about your experience…" /></label>
            <label className="review-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label>
            <button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? 'Submitting…' : 'Submit review'} <ArrowUpRight size={15} /></button>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

export default ReviewSection
