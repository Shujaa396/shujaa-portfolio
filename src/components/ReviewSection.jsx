import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star, X } from 'lucide-react'

const API = '/api'

function ReviewCard({ review, side = false }) {
  if (!review) return null
  return (
    <article className={side ? 'review-card-3d review-side-card' : 'review-card-3d review-main-card'}>
      <div className="review-card-topline">
        <span className="review-quote-icon"><Quote size={side ? 16 : 21} /></span>
        <span className="review-card-stars">{[1, 2, 3, 4, 5].map(n => <Star key={n} size={side ? 11 : 14} fill={n <= review.rating ? 'currentColor' : 'none'} />)}</span>
      </div>
      <p>{review.message}</p>
      <div className="review-author">
        <div className="review-avatar">{(review.display_name || 'C').trim().charAt(0).toUpperCase()}</div>
        <div><b>{review.display_name}</b><span>{new Date(review.created_at).toLocaleDateString()}</span></div>
        {!side && <span className="review-approved">VERIFIED FEEDBACK</span>}
      </div>
      {!side && review.owner_reply && <div className="owner-reply"><b>Reply from Shujaa</b><p>{review.owner_reply}</p></div>}
    </article>
  )
}

function ReviewSection() {
  const [reviews, setReviews] = useState([])
  const [stats, setStats] = useState({ count: 0, average: 0 })
  const [rating, setRating] = useState(5)
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [activeReview, setActiveReview] = useState(0)
  const [formOpen, setFormOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const controller = new AbortController()

    fetch(API + '/reviews', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Reviews are temporarily unavailable.')
        return response.json()
      })
      .then(data => {
        if (controller.signal.aborted) return
        setReviews(data.reviews || [])
        setStats(data.stats || { count: 0, average: 0 })
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setFeedback('Reviews are temporarily unavailable. Please try again later.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  function moveReview(direction) {
    setActiveReview(index => (index + direction + reviews.length) % reviews.length)
  }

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
      setFeedback('Thank you. Your review has been received and will appear after approval.')
      setFormOpen(false)
    } catch (error) {
      setFeedback(error.message)
    } finally {
      setSending(false)
    }
  }

  const active = reviews[activeReview]
  const previous = reviews.length > 1 ? reviews[(activeReview - 1 + reviews.length) % reviews.length] : null
  const next = reviews.length > 1 ? reviews[(activeReview + 1) % reviews.length] : null

  return (
    <section className="section-shell reviews-section" id="reviews">
      <div className="container review-container">
        <div className="review-heading">
          <p className="eyebrow">KIND WORDS <span className="eyebrow-rule" /></p>
          <h2>Experiences that <span className="text-gradient">speak for themselves.</span></h2>
          <p className="review-intro">A little feedback goes a long way. Here’s what people have shared about working together.</p>
          {stats.count > 0 && <div className="review-summary">
            <span className="review-summary-stars">{[1, 2, 3, 4, 5].map(n => <Star key={n} size={13} fill={n <= Math.round(stats.average) ? 'currentColor' : 'none'} />)}</span>
            <strong>{stats.average.toFixed(1)} / 5</strong><span>·</span><span>{stats.count} approved {stats.count === 1 ? 'review' : 'reviews'}</span>
          </div>}
        </div>

        <div className="review-carousel" aria-label="Client review carousel">
          <div className="review-carousel-stage">
            {reviews.length === 0 && !loading && <>
              <div className="review-side-wrap review-side-left review-preview-wrap"><div className="review-card-3d review-side-card review-preview-card"><span className="review-preview-label">CARD PREVIEW</span><div className="review-card-stars">★★★★★</div><p>Your experience can help future clients feel confident choosing to work together.</p><div className="review-preview-author"><span className="review-avatar">Y</span><span><b>YOUR NAME</b><small>Genuine client feedback</small></span></div></div></div>
              <div className="review-side-wrap review-side-right review-preview-wrap"><div className="review-card-3d review-side-card review-preview-card"><span className="review-preview-label">CARD PREVIEW</span><div className="review-card-stars">★★★★★</div><p>Approved feedback will be showcased here in this space once a client shares it.</p><div className="review-preview-author"><span className="review-avatar">Y</span><span><b>YOUR NAME</b><small>Genuine client feedback</small></span></div></div></div>
            </>}
            {previous && <div className="review-side-wrap review-side-left"><ReviewCard review={previous} side /></div>}
            {next && <div className="review-side-wrap review-side-right"><ReviewCard review={next} side /></div>}
            <div className="review-center-wrap" aria-live="polite">
              {loading ? <div className="review-empty">Loading approved reviews…</div> :
                active ? <AnimatePresence mode="wait">
                  <motion.div key={active.id}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, rotateY: 8, scale: .97 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, rotateY: -8, scale: .97 }}
                    transition={{ duration: reduceMotion ? .15 : .5, ease: [0.22, 1, 0.36, 1] }}>
                    <ReviewCard review={active} />
                  </motion.div>
                </AnimatePresence> :
                <div className="review-empty">
                  <span className="review-empty-stars">✦</span>
                  <b>Your reviews will appear here.</b>
                  <span>These are design previews only—not client testimonials. Genuine reviews appear here after approval.</span>
                </div>}
            </div>
          </div>

          {reviews.length > 0 && <div className="review-carousel-controls">
            <button type="button" aria-label="Previous review" onClick={() => moveReview(-1)} disabled={reviews.length < 2}><ArrowLeft size={17} /></button>
            <div className="review-carousel-dots" aria-label="Choose review">
              {reviews.map((review, index) => <button key={review.id} type="button" aria-label={'Show review ' + (index + 1)} aria-current={index === activeReview ? 'true' : undefined} className={index === activeReview ? 'active' : ''} onClick={() => setActiveReview(index)} />)}
            </div>
            <button type="button" aria-label="Next review" onClick={() => moveReview(1)} disabled={reviews.length < 2}><ArrowRight size={17} /></button>
          </div>}
          {!loading && reviews.length === 0 && <div className="review-carousel-controls review-empty-controls"><span>Be the first to share your experience</span></div>}
        </div>

        <div className="review-form-toggle-wrap">
          <button type="button" className="review-form-toggle" onClick={() => { setFormOpen(open => !open); setFeedback('') }} aria-expanded={formOpen}>
            {formOpen ? 'Close review form' : 'Write a review'} {formOpen ? <X size={15} /> : <ArrowUpRight size={15} />}
          </button>
        </div>

        <AnimatePresence>
          {formOpen && <motion.div className="review-form-panel"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: 12 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: 8 }}
            transition={{ duration: .3 }}>
            <form className="review-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>Share your experience</span><span className="form-required">* Required</span></div>
              <p className="review-form-copy">Your review is checked before it appears publicly.</p>
              <div className="review-form-grid">
                <label>Your name<input name="name" required minLength="2" maxLength="80" placeholder="Your name" /></label>
                <label>Email <small>(optional, never shown publicly)</small><input name="email" type="email" maxLength="254" placeholder="you@example.com" /></label>
              </div>
              <div className="rating-picker"><span>Your rating</span><div role="group" aria-label="Choose a rating">{[1, 2, 3, 4, 5].map(n => <button key={n} type="button" className={n <= rating ? 'selected' : ''} aria-label={n + ' stars'} onClick={() => setRating(n)}><Star size={22} fill={n <= rating ? 'currentColor' : 'none'} /></button>)}</div></div>
              <label>Your review<textarea name="message" required minLength="20" maxLength="1200" rows="4" placeholder="Tell visitors about your experience…" /></label>
              <label className="review-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label>
              <button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? 'Submitting…' : 'Submit review'} <ArrowUpRight size={15} /></button>
              {feedback && <p className="form-feedback" role="status">{feedback}</p>}
            </form>
          </motion.div>}
        </AnimatePresence>
        {!formOpen && feedback && <p className="form-feedback review-global-feedback" role="status">{feedback}</p>}
      </div>
    </section>
  )
}

export default ReviewSection
