// @vitest-environment node
import 'dotenv/config'
import { describe, it, expect, vi } from 'vitest'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { notifyContact } from '@/leasing/contactNotifications'
import { validateLeasingInput } from '@/leasing/validation'
import { randomUUID } from 'node:crypto'

describe('Contact delivery and viewing preferences', () => {
  it('keeps a saved contact and retries only the failed customer delivery', async () => {
    if (process.env.VERCEL_ENV === 'production' || process.env.SMTP_HOST)
      throw new Error('Local testing without SMTP only')
    const payload = await getPayload({ config })
    const doc = await payload.create({
      collection: 'contact-requests',
      data: {
        reference: `QA-${randomUUID()}`,
        name: 'Delivery QA',
        email: 'qa-contact-delivery@example.invalid',
        topic: 'General inquiry',
        message: 'Temporary notification verification.',
      },
    })
    vi.stubEnv('SMTP_HOST', 'test.invalid')
    vi.stubEnv('SMTP_FROM_ADDRESS', 'test@example.invalid')
    vi.stubEnv('PREVIEW_EMAIL_RECIPIENT', 'qa@example.invalid')
    const send = vi
      .spyOn(payload, 'sendEmail')
      .mockResolvedValueOnce({})
      .mockRejectedValueOnce(new Error('Simulated outage'))
      .mockResolvedValueOnce({})
    try {
      await notifyContact(payload, doc.id)
      const failed = await payload.findByID({ collection: 'contact-requests', id: doc.id })
      expect(failed.notificationStatus).toBe('failed')
      expect(failed.teamNotifiedAt).toBeTruthy()
      expect(failed.customerNotifiedAt).toBeFalsy()
      await notifyContact(payload, doc.id)
      const saved = await payload.findByID({ collection: 'contact-requests', id: doc.id })
      expect(saved.notificationStatus).toBe('sent')
      expect(saved.customerNotifiedAt).toBeTruthy()
      expect(send).toHaveBeenCalledTimes(3)
      expect(send.mock.calls[2][0].to).toBe(doc.email)
      await notifyContact(payload, doc.id)
      expect(send).toHaveBeenCalledTimes(3)
    } finally {
      send.mockRestore()
      vi.unstubAllEnvs()
      await payload.delete({ collection: 'contact-requests', id: doc.id })
    }
  })
  it('does not send Preview mail without a test recipient', async () => {
    if (process.env.VERCEL_ENV === 'production' || process.env.SMTP_HOST)
      throw new Error('Local testing without SMTP only')
    const payload = await getPayload({ config })
    const doc = await payload.create({
      collection: 'contact-requests',
      data: {
        reference: `QA-${randomUUID()}`,
        name: 'Preview QA',
        email: 'qa-contact-preview@example.invalid',
        topic: 'General inquiry',
        message: 'Temporary Preview verification.',
      },
    })
    vi.stubEnv('VERCEL_ENV', 'preview')
    vi.stubEnv('SMTP_HOST', 'test.invalid')
    vi.stubEnv('SMTP_FROM_ADDRESS', 'test@example.invalid')
    vi.stubEnv('PREVIEW_EMAIL_RECIPIENT', '')
    const send = vi.spyOn(payload, 'sendEmail').mockResolvedValue({})
    try {
      await notifyContact(payload, doc.id)
      expect(send).not.toHaveBeenCalled()
      expect(
        (await payload.findByID({ collection: 'contact-requests', id: doc.id })).notificationStatus,
      ).toBe('not-configured')
    } finally {
      send.mockRestore()
      vi.unstubAllEnvs()
      await payload.delete({ collection: 'contact-requests', id: doc.id })
    }
  })
  it('preserves valid optional viewing preferences and rejects unknown values', () => {
    const base = {
      name: 'QA Visitor',
      email: 'qa@example.invalid',
      project: 'baran-townhouses',
      idempotencyKey: randomUUID(),
    }
    expect(
      validateLeasingInput({ ...base, viewingMode: 'remote', viewingNotes: 'Weekday afternoons' }),
    ).toMatchObject({ viewingMode: 'remote', viewingNotes: 'Weekday afternoons' })
    expect(() => validateLeasingInput({ ...base, viewingMode: 'confirmed-booking' })).toThrow(
      'valid viewing preference',
    )
    expect(() => validateLeasingInput({ ...base, viewingNotes: 'x'.repeat(301) })).toThrow(
      'too long',
    )
    expect(validateLeasingInput(base)).not.toHaveProperty('viewingMode')
  })
})
