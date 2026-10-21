// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  find: vi.fn(),
  create: vi.fn(),
  findGlobal: vi.fn(),
  slot: vi.fn(),
}))
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => mocks }))
vi.mock('@/leasing/rateLimit', () => ({ consumeRequestSlot: mocks.slot }))
vi.mock('@/utilities/getURL', () => ({ getServerSideURL: () => 'http://localhost:3000' }))
import { POST } from '@/app/(frontend)/api/newsletter/route'

const request = (body: unknown, origin = 'http://localhost:3000') =>
  new Request('http://localhost:3000/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', origin },
    body: JSON.stringify(body),
  })

describe('Newsletter subscription endpoint', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.slot.mockResolvedValue(true)
    mocks.find.mockResolvedValue({ docs: [] })
    mocks.create.mockResolvedValue({ id: 'subscriber' })
    mocks.findGlobal.mockResolvedValue({ newsletter: { consent: 'Approved newsletter consent' } })
  })
  it('stores normalized email and the consent shown in the footer', async () => {
    expect((await POST(request({ email: ' Person@Example.com ', consent: true }))).status).toBe(200)
    expect(mocks.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          email: 'person@example.com',
          consentText: 'Approved newsletter consent',
          status: 'subscribed',
        }),
      }),
    )
  })
  it('rejects missing consent, invalid email and honeypot submissions', async () => {
    for (const body of [
      { email: 'a@example.com' },
      { email: 'invalid', consent: true },
      { email: 'a@example.com', consent: true, website: 'spam' },
    ])
      expect((await POST(request(body))).status).toBe(400)
    expect(mocks.create).not.toHaveBeenCalled()
  })
  it('does not duplicate or silently reactivate an existing subscriber', async () => {
    mocks.find.mockResolvedValue({ docs: [{ status: 'unsubscribed' }] })
    expect((await POST(request({ email: 'a@example.com', consent: true }))).status).toBe(200)
    expect(mocks.create).not.toHaveBeenCalled()
  })
  it('rejects foreign origins and rate-limited submissions', async () => {
    expect(
      (await POST(request({ email: 'a@example.com', consent: true }, 'https://other.example')))
        .status,
    ).toBe(403)
    mocks.slot.mockResolvedValue(false)
    expect((await POST(request({ email: 'a@example.com', consent: true }))).status).toBe(429)
    expect(mocks.create).not.toHaveBeenCalled()
  })
  it('honors the newsletter visibility setting', async () => {
    mocks.findGlobal.mockResolvedValue({ newsletter: { enabled: false } })
    expect((await POST(request({ email: 'a@example.com', consent: true }))).status).toBe(403)
    expect(mocks.create).not.toHaveBeenCalled()
  })
})
