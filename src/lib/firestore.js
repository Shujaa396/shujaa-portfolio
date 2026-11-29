const PROJECT_ID = 'shujaa-portfolio-manager'
const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY
const ROOT = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`

function encodeValue(value) {
  if (value === null) return { nullValue: null }
  if (typeof value === 'string') return { stringValue: value }
  if (typeof value === 'boolean') return { booleanValue: value }
  if (Number.isInteger(value)) return { integerValue: String(value) }
  if (typeof value === 'number') return { doubleValue: value }
  return { stringValue: String(value) }
}

function decodeValue(value = {}) {
  if ('stringValue' in value) return value.stringValue
  if ('integerValue' in value) return Number(value.integerValue)
  if ('doubleValue' in value) return value.doubleValue
  if ('booleanValue' in value) return value.booleanValue
  if ('timestampValue' in value) return value.timestampValue
  if ('nullValue' in value) return null
  return null
}

function decodeDocument(document) {
  const fields = Object.fromEntries(
    Object.entries(document.fields || {}).map(([key, value]) => [key, decodeValue(value)])
  )
  return { id: document.name.split('/').pop(), ...fields }
}

async function request(path, options = {}) {
  if (!API_KEY) throw new Error('Firebase is not configured yet. Please try again later.')
  const response = await fetch(`${ROOT}/${path}${path.includes('?') ? '&' : '?'}key=${API_KEY}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(payload.error?.message || 'The database request failed.')
  return payload
}

async function submit(path, data) {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(payload.error || 'Your submission could not be saved.')
  return payload
}

export async function createEnquiry(data) {
  return submit('/api/enquiries', {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    businessType: data.businessType || '',
    subject: data.subject.trim(),
    message: data.message.trim(),
  })
}

export async function createReview(data) {
  return submit('/api/reviews', {
    name: data.name.trim(),
    email: (data.email || '').trim().toLowerCase(),
    rating: Number(data.rating),
    message: data.message.trim(),
  })
}

export async function getApprovedReviews() {
  const payload = await request(':runQuery', {
    method: 'POST',
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'reviews' }],
        where: { fieldFilter: { field: { fieldPath: 'status' }, op: 'EQUAL', value: { stringValue: 'approved' } } },
        orderBy: [{ field: { fieldPath: 'created_at' }, direction: 'DESCENDING' }],
        limit: 50,
      },
    }),
  })
  const reviews = (Array.isArray(payload) ? payload : []).filter(item => item.document).map(item => decodeDocument(item.document))
  const average = reviews.length ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length : 0
  return { reviews, stats: { count: reviews.length, average } }
}
