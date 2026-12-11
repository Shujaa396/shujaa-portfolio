import test from 'node:test'
import assert from 'node:assert/strict'
import { createReviewHandler } from './reviews.js'

function response() {
  return {
    statusCode: null,
    headers: {},
    body: null,
    setHeader(name, value) { this.headers[name] = value },
    status(code) { this.statusCode = code; return this },
    json(body) { this.body = body; return this },
  }
}

function setup({ add = async () => ({ id: 'new-review' }), approved = [] } = {}) {
  const writes = []
  const collection = {
    add: async value => { writes.push(value); return add(value) },
    where: () => ({
      get: async () => ({
        docs: approved.map((value, index) => ({
          id: String(index + 1),
          data: () => value,
        })),
      }),
    }),
  }
  const handler = createReviewHandler({
    getDatabase: () => ({ collection: () => collection }),
    parseBody: req => req.body || {},
    isValidEmail: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  })
  return { handler, writes }
}

test('rejects unsupported methods and advertises allowed methods', async () => {
  const { handler } = setup()
  const res = response()
  await handler({ method: 'PUT' }, res)
  assert.equal(res.statusCode, 405)
  assert.equal(res.headers.Allow, 'GET, POST')
})

test('silently accepts a populated honeypot without writing', async () => {
  const { handler, writes } = setup()
  const res = response()
  await handler({ method: 'POST', body: { website: 'bot-filled' } }, res)
  assert.equal(res.statusCode, 200)
  assert.deepEqual(res.body, { ok: true })
  assert.equal(writes.length, 0)
})

test('rejects names shorter than two characters', async () => {
  const { handler } = setup()
  const res = response()
  await handler({ method: 'POST', body: { name: 'A', rating: 5, message: 'A sufficiently long review.' } }, res)
  assert.equal(res.statusCode, 400)
})

test('rejects invalid optional email addresses', async () => {
  const { handler } = setup()
  const res = response()
  await handler({ method: 'POST', body: { name: 'Sam User', email: 'not-an-email', rating: 5, message: 'A sufficiently long review.' } }, res)
  assert.equal(res.statusCode, 400)
})

test('accepts an empty optional email and stores a pending review', async () => {
  const { handler, writes } = setup()
  const res = response()
  await handler({ method: 'POST', body: { name: 'Sam User', email: '', rating: '5', message: 'A genuinely helpful review for this portfolio.' } }, res)
  assert.equal(res.statusCode, 201)
  assert.deepEqual(res.body, { ok: true })
  assert.equal(writes.length, 1)
  assert.equal(writes[0].display_name, 'Sam User')
  assert.equal(writes[0].rating, 5)
  assert.equal(writes[0].status, 'pending')
  assert.equal(writes[0].owner_reply, '')
})

test('rejects ratings outside the integer range 1–5', async t => {
  for (const rating of [0, 6, 2.5, 'five']) {
    await t.test(String(rating), async () => {
      const { handler } = setup()
      const res = response()
      await handler({ method: 'POST', body: { name: 'Sam User', rating, message: 'A genuinely helpful review for this portfolio.' } }, res)
      assert.equal(res.statusCode, 400)
    })
  }
})

test('rejects review messages shorter than 20 characters', async () => {
  const { handler } = setup()
  const res = response()
  await handler({ method: 'POST', body: { name: 'Sam User', rating: 4, message: 'Too short' } }, res)
  assert.equal(res.statusCode, 400)
})

test('returns approved reviews and calculates count and average', async () => {
  const { handler } = setup({ approved: [
    { rating: 5, created_at: '2026-02-02T00:00:00.000Z' },
    { rating: 3, created_at: '2026-01-01T00:00:00.000Z' },
  ] })
  const res = response()
  await handler({ method: 'GET' }, res)
  assert.equal(res.statusCode, 200)
  assert.equal(res.body.stats.count, 2)
  assert.equal(res.body.stats.average, 4)
  assert.equal(res.body.reviews[0].id, '1')
})

test('returns a safe error when saving fails', async () => {
  const { handler } = setup({ add: async () => { throw new Error('Firestore unavailable') } })
  const res = response()
  const originalError = console.error
  console.error = () => {}
  try {
    await handler({ method: 'POST', body: { name: 'Sam User', rating: 4, message: 'A genuinely helpful review for this portfolio.' } }, res)
  } finally {
    console.error = originalError
  }
  assert.equal(res.statusCode, 500)
  assert.match(res.body.error, /could not be saved/)
})

test('returns a safe error when fetching approved reviews fails', async () => {
  const handler = createReviewHandler({
    getDatabase: () => ({ collection: () => ({ where: () => ({ get: async () => { throw new Error('Firestore unavailable') } }) }) }),
  })
  const res = response()
  const originalError = console.error
  console.error = () => {}
  try {
    await handler({ method: 'GET' }, res)
  } finally {
    console.error = originalError
  }
  assert.equal(res.statusCode, 500)
  assert.match(res.body.error, /temporarily unavailable/)
})
