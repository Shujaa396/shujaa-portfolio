import test from 'node:test'
import assert from 'node:assert/strict'
import { createEnquiryHandler } from './enquiries.js'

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

const validEnquiry = {
  name: 'Aemen Fatima',
  email: 'AEMEN@example.com',
  businessType: 'Web development',
  subject: 'Portfolio enquiry',
  message: 'I would like to discuss a possible website project.',
}

function setup({ add = async () => ({ id: 'new-enquiry' }) } = {}) {
  const writes = []
  const handler = createEnquiryHandler({
    getDatabase: () => ({
      collection: name => {
        assert.equal(name, 'enquiries')
        return {
          add: async value => {
            writes.push(value)
            return add(value)
          },
        }
      },
    }),
    parseBody: req => req.body || {},
    isValidEmail: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  })
  return { handler, writes }
}

test('rejects unsupported methods and advertises POST', async () => {
  const { handler } = setup()
  const res = response()

  await handler({ method: 'PUT' }, res)

  assert.equal(res.statusCode, 405)
  assert.equal(res.headers.Allow, 'POST')
  assert.deepEqual(res.body, { error: 'Method not allowed.' })
})

test('accepts a valid enquiry and returns 201', async () => {
  const { handler, writes } = setup()
  const res = response()

  await handler({ method: 'POST', body: validEnquiry }, res)

  assert.equal(res.statusCode, 201)
  assert.deepEqual(res.body, { ok: true })
  assert.equal(writes.length, 1)
})

const invalidCases = [
  ['name shorter than 2 characters', { name: 'A' }],
  ['name longer than 100 characters', { name: 'A'.repeat(101) }],
  ['invalid email address', { email: 'not-an-email' }],
  ['subject shorter than 2 characters', { subject: 'A' }],
  ['subject longer than 150 characters', { subject: 'S'.repeat(151) }],
  ['message shorter than 20 characters', { message: 'Too short' }],
  ['message longer than 3000 characters', { message: 'M'.repeat(3001) }],
]

for (const [description, overrides] of invalidCases) {
  test(`rejects an enquiry with ${description}`, async () => {
    const { handler, writes } = setup()
    const res = response()

    await handler({ method: 'POST', body: { ...validEnquiry, ...overrides } }, res)

    assert.equal(res.statusCode, 400)
    assert.deepEqual(res.body, { error: 'Please check the form fields and try again.' })
    assert.equal(writes.length, 0)
  })
}

test('silently accepts honeypot submissions without writing to Firestore', async () => {
  const { handler, writes } = setup()
  const res = response()

  await handler({ method: 'POST', body: { ...validEnquiry, website: 'bot-filled' } }, res)

  assert.equal(res.statusCode, 200)
  assert.deepEqual(res.body, { ok: true })
  assert.equal(writes.length, 0)
})

test('saves valid enquiry data with the expected fields and new status', async () => {
  const { handler, writes } = setup()
  const res = response()

  await handler({ method: 'POST', body: validEnquiry }, res)

  assert.equal(res.statusCode, 201)
  assert.equal(writes.length, 1)
  assert.deepEqual(Object.keys(writes[0]).sort(), [
    'business_type', 'created_at', 'email', 'message', 'name', 'status', 'subject',
  ])
  assert.deepEqual({
    name: writes[0].name,
    email: writes[0].email,
    business_type: writes[0].business_type,
    subject: writes[0].subject,
    message: writes[0].message,
    status: writes[0].status,
  }, {
    name: 'Aemen Fatima',
    email: 'aemen@example.com',
    business_type: 'Web development',
    subject: 'Portfolio enquiry',
    message: validEnquiry.message,
    status: 'new',
  })
  assert.equal(Number.isNaN(Date.parse(writes[0].created_at)), false)
})

test('returns HTTP 500 with the safe error message when Firestore fails', async () => {
  const { handler, writes } = setup({
    add: async () => { throw new Error('private Firestore connection details') },
  })
  const res = response()
  const originalError = console.error
  console.error = () => {}

  try {
    await handler({ method: 'POST', body: validEnquiry }, res)
  } finally {
    console.error = originalError
  }

  assert.equal(res.statusCode, 500)
  assert.deepEqual(res.body, {
    error: 'The enquiry could not be saved. Please email directly instead.',
  })
  assert.doesNotMatch(res.body.error, /private Firestore connection details/)
  assert.equal(writes.length, 1)
})
