import { useCallback, useEffect, useState } from 'react'

const PROJECT_ID = 'shujaa-portfolio-manager'
const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY
const AUTH_ROOT = 'https://identitytoolkit.googleapis.com/v1'
const DB_ROOT = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`
const OWNER_EMAIL = 'webshujaa396@gmail.com'

function valueOf(value = {}) {
  if ('stringValue' in value) return value.stringValue
  if ('integerValue' in value) return Number(value.integerValue)
  if ('doubleValue' in value) return value.doubleValue
  if ('booleanValue' in value) return value.booleanValue
  if ('timestampValue' in value) return value.timestampValue
  return null
}

function documentOf(doc) {
  const fields = Object.fromEntries(Object.entries(doc.fields || {}).map(([key, value]) => [key, valueOf(value)]))
  return { id: doc.name.split('/').pop(), ...fields }
}

function stringField(value) { return { stringValue: String(value ?? '') } }

async function api(url, options = {}) {
  const response = await fetch(url, options)
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.error?.message || 'Request failed. Please try again.')
  return body
}

const styles = {
  page: { minHeight: '100vh', background: '#080b14', color: '#f4f6ff', padding: '32px 18px', fontFamily: 'Inter, system-ui, sans-serif' },
  shell: { maxWidth: 1080, margin: '0 auto' },
  panel: { background: '#111827', border: '1px solid #263247', borderRadius: 18, padding: 22 },
  muted: { color: '#9caec6' },
  field: { width: '100%', boxSizing: 'border-box', background: '#0b1220', color: '#fff', border: '1px solid #334155', borderRadius: 10, padding: '12px 14px', marginTop: 7 },
  button: { border: 0, borderRadius: 10, background: '#7c6cff', color: 'white', fontWeight: 700, padding: '11px 16px', cursor: 'pointer' },
  secondary: { border: '1px solid #43516b', borderRadius: 10, background: '#172235', color: '#e8edfa', padding: '9px 13px', cursor: 'pointer' },
}

function Admin() {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState('')
  const [email, setEmail] = useState(OWNER_EMAIL)
  const [password, setPassword] = useState('')
  const [tab, setTab] = useState('enquiries')
  const [enquiries, setEnquiries] = useState([])
  const [reviews, setReviews] = useState([])
  const [filter, setFilter] = useState('all')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = useCallback(async (idToken) => {
    const headers = { Authorization: `Bearer ${idToken}` }
    const [enquiryData, reviewData] = await Promise.all([
      api(`${DB_ROOT}/enquiries?pageSize=100`, { headers }),
      api(`${DB_ROOT}/reviews?pageSize=100`, { headers }),
    ])
    setEnquiries((enquiryData.documents || []).map(documentOf).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))))
    setReviews((reviewData.documents || []).map(documentOf).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))))
  }, [])

  async function signIn(event) {
    event.preventDefault()
    setBusy(true); setError('')
    try {
      if (!API_KEY) throw new Error('Firebase is not configured. Add VITE_FIREBASE_API_KEY in Vercel first.')
      const result = await api(`${AUTH_ROOT}/accounts:signInWithPassword?key=${API_KEY}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, returnSecureToken: true }),
      })
      if (result.email !== OWNER_EMAIL || result.emailVerified !== true) throw new Error('Use the verified owner account webshujaa396@gmail.com.')
      setUser(result.email); setToken(result.idToken); setPassword('')
      await load(result.idToken)
    } catch (e) { setUser(null); setToken(''); setError(e.message) }
    finally { setBusy(false) }
  }

  async function refresh() {
    if (!token) return
    setBusy(true); setError('')
    try { await load(token); setNotice('Inbox refreshed.') }
    catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }

  async function updateReview(review, status, reply = review.owner_reply || '') {
    setBusy(true); setError(''); setNotice('')
    try {
      const fields = { status: stringField(status), owner_reply: stringField(reply), updated_at: stringField(new Date().toISOString()) }
      const mask = Object.keys(fields).map(key => `updateMask.fieldPaths=${encodeURIComponent(key)}`).join('&')
      await api(`${DB_ROOT}/reviews/${review.id}?${mask}`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      })
      await load(token); setNotice(status === 'approved' ? 'Review approved and now public.' : status === 'rejected' ? 'Review rejected.' : 'Review updated.')
    } catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }

  async function updateEnquiry(enquiry, status) {
    setBusy(true); setError(''); setNotice('')
    try {
      await api(`${DB_ROOT}/enquiries/${enquiry.id}?updateMask.fieldPaths=status`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: { status: stringField(status) } }),
      })
      await load(token); setNotice('Enquiry status updated.')
    } catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }

  function logout() { setUser(null); setToken(''); setEnquiries([]); setReviews([]); setNotice(''); setError('') }

  const visible = tab === 'enquiries'
    ? enquiries.filter(item => filter === 'all' || (item.status || 'new') === filter)
    : reviews.filter(item => filter === 'all' || (item.status || 'pending') === filter)

  useEffect(() => { document.title = user ? 'Portfolio Manager | Inbox' : 'Portfolio Manager | Owner Login' }, [user])

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 26, flexWrap: 'wrap' }}>
          <div><div style={{ color: '#9c8cff', fontSize: 12, letterSpacing: 2, fontWeight: 800 }}>SHUJAA HUSSAIN</div><h1 style={{ margin: '6px 0', fontSize: 28 }}>Portfolio Manager</h1><div style={styles.muted}>Private owner inbox · Firebase</div></div>
          {user && <button style={styles.secondary} onClick={logout}>Sign out</button>}
        </header>
        {error && <p role="alert" style={{ color: '#ff9b9b', background: '#351b28', padding: 12, borderRadius: 10 }}>{error}</p>}
        {notice && <p role="status" style={{ color: '#9de7bd', background: '#123326', padding: 12, borderRadius: 10 }}>{notice}</p>}
        {!user ? (
          <form onSubmit={signIn} style={{ ...styles.panel, maxWidth: 440, margin: '7vh auto' }}>
            <h2 style={{ marginTop: 0 }}>Owner sign in</h2>
            <p style={styles.muted}>Only the verified portfolio owner account can access enquiries and moderate reviews.</p>
            <label style={{ display: 'block', marginTop: 18 }}>Email<input style={styles.field} type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required /></label>
            <label style={{ display: 'block', marginTop: 15 }}>Password<input style={styles.field} type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required /></label>
            <button disabled={busy} style={{ ...styles.button, width: '100%', marginTop: 20 }}>{busy ? 'Signing in…' : 'Sign in securely'}</button>
          </form>
        ) : (
          <>
            <div style={{ ...styles.panel, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 18 }}>
              <div><b>{user}</b><div style={styles.muted}>Signed in · verified owner</div></div>
              <div style={{ display: 'flex', gap: 10 }}><button style={styles.secondary} onClick={refresh} disabled={busy}>Refresh inbox</button></div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
              {['enquiries', 'reviews'].map(name => <button key={name} onClick={() => { setTab(name); setFilter('all') }} style={tab === name ? styles.button : styles.secondary}>{name[0].toUpperCase() + name.slice(1)} ({name === 'enquiries' ? enquiries.length : reviews.length})</button>)}
              <select aria-label="Filter records" value={filter} onChange={e => setFilter(e.target.value)} style={{ ...styles.field, width: 'auto', marginTop: 0 }}>
                <option value="all">All statuses</option>
                {tab === 'enquiries' ? <><option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option></> : <><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></>}
              </select>
            </div>
            <div style={{ display: 'grid', gap: 13 }}>
              {visible.length === 0 && <div style={styles.panel}><p style={styles.muted}>No records in this view yet.</p></div>}
              {visible.map(item => (
                <article key={item.id} style={styles.panel}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <div><h3 style={{ margin: '0 0 5px' }}>{tab === 'enquiries' ? item.subject : item.display_name}</h3><div style={styles.muted}>{tab === 'enquiries' ? item.name : `${item.rating || 0}/5 stars`} · {item.email || 'No email'} · {item.created_at ? new Date(item.created_at).toLocaleString() : 'Date unavailable'}</div></div>
                    <span style={{ color: '#c4baff', fontWeight: 700, textTransform: 'capitalize' }}>{item.status || (tab === 'enquiries' ? 'new' : 'pending')}</span>
                  </div>
                  <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{item.message}</p>
                  {tab === 'enquiries' ? (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button style={styles.secondary} disabled={busy} onClick={() => updateEnquiry(item, 'contacted')}>Mark contacted</button>
                      <button style={styles.secondary} disabled={busy} onClick={() => updateEnquiry(item, 'closed')}>Close enquiry</button>
                      <a href={`mailto:${encodeURIComponent(item.email || '')}?subject=${encodeURIComponent('Re: ' + (item.subject || 'Your enquiry'))}`} style={{ ...styles.secondary, textDecoration: 'none' }}>Reply by email</a>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gap: 10 }}>
                      <textarea aria-label="Owner reply" defaultValue={item.owner_reply || ''} placeholder="Optional public reply…" rows={2} id={`reply-${item.id}`} style={styles.field} />
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button style={styles.button} disabled={busy} onClick={() => updateReview(item, 'approved', document.getElementById(`reply-${item.id}`)?.value || '')}>Approve & publish</button>
                        <button style={styles.secondary} disabled={busy} onClick={() => updateReview(item, 'rejected')}>Reject</button>
                        <button style={styles.secondary} disabled={busy} onClick={() => updateReview(item, item.status || 'pending', document.getElementById(`reply-${item.id}`)?.value || '')}>Save reply</button>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Admin
