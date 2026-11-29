import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getMessaging } from 'firebase-admin/messaging'

const projectId = process.env.FIREBASE_PROJECT_ID || 'shujaa-portfolio-manager'

function getAdminApp() {
  const existing = getApps()
  if (existing.length) return existing[0]
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  if (!raw) throw new Error('Server configuration is missing FIREBASE_SERVICE_ACCOUNT_JSON.')
  const serviceAccount = JSON.parse(raw)
  return initializeApp({ credential: cert(serviceAccount), projectId })
}

export function database() {
  return getFirestore(getAdminApp())
}

export async function notifyOwner(title, body) {
  const db = database()
  await db.collection('mobile_notifications').add({
    title, body, created_at: new Date().toISOString(),
  })
  const snapshot = await db.collection('mobile_devices').get()
  const devices = snapshot.docs.map(doc => ({ id: doc.id, token: doc.get('fcm_token') })).filter(item => item.token)
  if (!devices.length) return { sent: 0 }
  const result = await getMessaging(getAdminApp()).sendEachForMulticast({
    tokens: devices.map(item => item.token),
    notification: { title, body },
    android: { priority: 'high', notification: { channelId: 'portfolio_updates', sound: 'default' } },
  })
  const invalid = []
  result.responses.forEach((response, index) => {
    if (!response.success && ['messaging/registration-token-not-registered', 'messaging/invalid-registration-token'].includes(response.error?.code)) {
      invalid.push(devices[index].id)
    }
  })
  if (invalid.length) {
    const batch = db.batch()
    invalid.forEach(id => batch.delete(db.collection('mobile_devices').doc(id)))
    await batch.commit()
  }
  return { sent: result.successCount }
}

export function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body) } catch { return {} }
  }
  return {}
}

export function validEmail(email) {
  return typeof email === 'string' && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
