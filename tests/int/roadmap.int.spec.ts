// @vitest-environment node
import 'dotenv/config'
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest'
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import type { User } from '@/payload-types'
import { validateLeasingInput } from '@/leasing/validation'
import { consumeRequestSlot } from '@/leasing/rateLimit'
import { notifyLeasing } from '@/leasing/notifications'
import { randomUUID, createHash } from 'node:crypto'
let payload: Payload
const marker = randomUUID()
const users: User[] = []
let projectId: string
let requestId: string
const unitIds: string[] = []
const mediaIds: string[] = []
const context = { disableRevalidate: true }
describe('CMS and leasing boundaries', () => {
  beforeAll(async () => {
    if(process.env.VERCEL_ENV === 'production') throw new Error('Use a separate test database for integration tests.')
    payload = await getPayload({ config })
    for (const role of ['admin', 'editor', 'leasing'] as const)
      users.push(
        await payload.create({
          collection: 'users',
          data: {
            email: `qa-${role}-${marker}@example.invalid`,
            password: randomUUID(),
            role,
            name: 'Automated QA',
          },
          context,
        }),
      )
    const cover = (await payload.find({ collection: 'media', limit: 1, depth: 0 })).docs[0]
    if (!cover) throw new Error('Import project content before running integration checks.')
    const project = await payload.create({
      collection: 'projects',
      context,
      data: {
        name: 'QA draft',
        slug: `qa-${marker}`,
        location: 'Test',
        type: 'Residential',
        status: 'Completed',
        description: 'Automated fixture',
        cover: cover.id,
        _status: 'draft',
      },
    })
    projectId = project.id
    const request = await payload.create({
      collection: 'leasing-requests',
      data: {
        reference: `QA-${marker}`,
        idempotencyKey: marker,
        payloadHash: 'fixture',
        status: 'new',
        name: 'Test visitor',
        email: 'qa@example.invalid',
        project: projectId,
      },
    })
    requestId = request.id
  })
  afterAll(async () => {
    if (requestId) await payload.delete({ collection: 'leasing-requests', id: requestId })
    for (const id of unitIds) await payload.delete({ collection: 'units', id, context })
    for (const id of mediaIds) await payload.delete({ collection: 'media', id, context })
    if (projectId) await payload.delete({ collection: 'projects', id: projectId, context })
    for (const user of users) await payload.delete({ collection: 'users', id: user.id })
    await payload.delete({
      collection: 'request-limits',
      where: {
        key: {
          contains: createHash('sha256')
            .update(process.env.PAYLOAD_SECRET + ':qa-' + marker)
            .digest('hex'),
        },
      },
    })
  })
  it('hides draft projects from visitors and leasing staff', async () => {
    for (const user of [undefined, users[2]]) {
      const result = await payload.find({
        collection: 'projects',
        user,
        overrideAccess: false,
        draft: true,
        where: { id: { equals: projectId } },
      })
      expect(result.docs).toHaveLength(0)
    }
    const editor = await payload.find({
      collection: 'projects',
      user: users[1],
      overrideAccess: false,
      draft: true,
      where: { id: { equals: projectId } },
    })
    expect(editor.docs).toHaveLength(1)
  })
  it('keeps inquiry PII private and blocks direct public creation', async () => {
    for (const user of [undefined, users[1]])
      await expect(
        payload.find({ collection: 'leasing-requests', overrideAccess: false, user }),
      ).rejects.toThrow()
    const staff = await payload.find({
      collection: 'leasing-requests',
      overrideAccess: false,
      user: users[2],
      where: { id: { equals: requestId } },
    })
    expect(staff.docs).toHaveLength(1)
    await expect(
      payload.create({
        collection: 'leasing-requests',
        overrideAccess: false,
        data: {
          reference: 'unauthorized',
          idempotencyKey: randomUUID(),
          payloadHash: 'x',
          status: 'new',
          name: 'x',
          email: 'x@example.invalid',
          project: projectId,
        },
      }),
    ).rejects.toThrow()
  })
  it('prevents role escalation and leasing staff editing website content', async () => {
    const result = await payload.update({
      collection: 'users',
      id: users[1].id,
      user: users[1],
      overrideAccess: false,
      data: { role: 'admin' },
    })
    expect(result.role).toBe('editor')
    await expect(
      payload.update({
        collection: 'projects',
        id: projectId,
        user: users[2],
        overrideAccess: false,
        context,
        data: { name: 'unauthorized' },
      }),
    ).rejects.toThrow()
    await expect(
      payload.updateGlobal({
        slug: 'site-settings',
        user: users[2],
        overrideAccess: false,
        context,
        data: { phone: 'unauthorized' },
      }),
    ).rejects.toThrow()
  })
  it('prevents deleting a project cover that is still referenced', async () => {
    const project = await payload.findByID({
      collection: 'projects',
      id: projectId,
      depth: 0,
      draft: true,
    })
    const coverId = typeof project.cover === 'string' ? project.cover : project.cover.id
    await expect(payload.delete({ collection: 'media', id: coverId, context })).rejects.toThrow(
      'used in projects',
    )
  })
  it('uses persistent atomic slots across repeated submissions', async () => {
    const results = await Promise.all(
      Array.from({ length: 8 }, () => consumeRequestSlot(payload, `qa-${marker}`)),
    )
    expect(results.filter(Boolean)).toHaveLength(5)
  })
  it('retains a saved inquiry when mail is not configured', async () => {
    if (process.env.SMTP_HOST) return
    await notifyLeasing(payload, requestId)
    const record = await payload.findByID({ collection: 'leasing-requests', id: requestId })
    expect(record.notificationStatus).toBe('not-configured')
    expect(record.email).toBe('qa@example.invalid')
  })
  it('retries a failed customer notification without resending the team message', async () => {
    vi.stubEnv('SMTP_HOST', 'test-mail.invalid')
    vi.stubEnv('SMTP_FROM_ADDRESS', 'test@example.invalid')
    vi.stubEnv('PREVIEW_EMAIL_RECIPIENT', 'qa@example.invalid')
    const send = vi
      .spyOn(payload, 'sendEmail')
      .mockResolvedValueOnce({})
      .mockRejectedValueOnce(new Error('Simulated mail outage'))
      .mockResolvedValueOnce({})
    try {
      await notifyLeasing(payload, requestId)
      const failed = await payload.findByID({ collection: 'leasing-requests', id: requestId })
      expect(failed.notificationStatus).toBe('failed')
      expect(failed.teamNotifiedAt).toBeTruthy()
      expect(failed.customerNotifiedAt).toBeFalsy()
      await notifyLeasing(payload, requestId)
      const saved = await payload.findByID({ collection: 'leasing-requests', id: requestId })
      expect(saved.notificationStatus).toBe('sent')
      expect(send).toHaveBeenCalledTimes(3)
      expect(send.mock.calls[2][0].to).toBe('qa@example.invalid')
    } finally {
      send.mockRestore()
      vi.unstubAllEnvs()
    }
  })
  it('hides unpublished rent in the public API', async () => {
    const unit = await payload.create({
      collection: 'units',
      context,
      data: {
        code: `QA-${marker}`,
        slug: `qa-${marker}`,
        project: projectId,
        availability: 'inquire',
        bedrooms: 3,
        bathrooms: 2,
        monthlyRent: 1234,
        showPrice: false,
        _status: 'published',
      },
    })
    unitIds.push(unit.id)
    const hidden = await payload.findByID({
      collection: 'units',
      id: unit.id,
      depth: 0,
      overrideAccess: false,
    })
    expect(hidden.monthlyRent).toBeUndefined()
    await payload.update({ collection: 'units', id: unit.id, context, data: { showPrice: true } })
    const visible = await payload.findByID({
      collection: 'units',
      id: unit.id,
      depth: 0,
      overrideAccess: false,
    })
    expect(visible.monthlyRent).toBe(1234)
  })
  it('uploads multiple media without import keys and generates derivatives', async () => {
    for (let index = 0; index < 2; index++) {
      const image = await payload.create({
        collection: 'media',
        context,
        filePath: 'public/projects/patak-logo.webp',
        data: { alt: 'Automated QA media', kind: 'brand' },
      })
      mediaIds.push(image.id)
      expect(image.mimeType).toBe('image/webp')
      expect(image.sizes?.thumbnail?.url).toBeTruthy()
    }
  })
  it('rejects spam and impossible dates, and whitelists submitted fields', () => {
    const input = {
      name: 'Test visitor',
      email: 'QA@EXAMPLE.INVALID',
      project: 'baran-townhouses',
      idempotencyKey: marker,
      status: 'completed',
      internalNotes: 'injected',
    }
    expect(validateLeasingInput(input)).not.toHaveProperty('internalNotes')
    expect(validateLeasingInput(input).email).toBe('qa@example.invalid')
    expect(() => validateLeasingInput({ ...input, website: 'spam' })).toThrow()
    expect(() => validateLeasingInput({ ...input, moveIn: '2026-02-30' })).toThrow()
    expect(() => validateLeasingInput({ ...input, contactPreference: 'phone' })).toThrow()
  })
})
