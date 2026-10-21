// @vitest-environment node
import 'dotenv/config'
import { randomUUID } from 'node:crypto'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import type { User } from '@/payload-types'
import { serializeSections } from '@/content/cms/serialize'

let payload: Payload
const marker = randomUUID()
const context = { disableRevalidate: true }
const users: User[] = []
let formId: string
let submissionId: string
let inquiryId: string

describe('Admin content coverage and independent form follow-up', () => {
  beforeAll(async () => {
    if (process.env.VERCEL_ENV === 'production' || process.env.SMTP_HOST)
      throw new Error('Use a local test database without real SMTP.')
    payload = await getPayload({ config })
    for (const role of ['admin', 'editor', 'leasing'] as const)
      users.push(
        await payload.create({
          collection: 'users',
          context,
          data: {
            email: `qa-coverage-${role}-${marker}@example.invalid`,
            password: randomUUID(),
            role,
            name: 'Coverage QA',
          },
        }),
      )
    const form = await payload.create({
      collection: 'forms',
      context,
      data: {
        title: `QA coverage ${marker}`,
        integration: 'custom',
        submitButtonLabel: 'Send',
        fields: [{ blockType: 'text', name: 'message', label: 'Message', required: true }],
        confirmationType: 'message',
        confirmationMessage: {
          root: {
            type: 'root',
            version: 1,
            direction: 'ltr',
            format: '',
            indent: 0,
            children: [
              {
                type: 'paragraph',
                version: 1,
                direction: 'ltr',
                format: '',
                indent: 0,
                children: [
                  {
                    type: 'text',
                    version: 1,
                    text: 'Thank you.',
                    detail: 0,
                    format: 0,
                    mode: 'normal',
                    style: '',
                  },
                ],
              },
            ],
          },
        },
        emails: [],
      },
    })
    formId = form.id
  })
  afterAll(async () => {
    if (inquiryId) await payload.delete({ collection: 'contact-requests', id: inquiryId, context })
    if (submissionId)
      await payload.delete({ collection: 'form-submissions', id: submissionId, context })
    if (formId) await payload.delete({ collection: 'forms', id: formId, context })
    for (const user of users) await payload.delete({ collection: 'users', id: user.id, context })
  })
  it('accepts custom answers and allows private follow-up without rewriting submitted data', async () => {
    const saved = await payload.create({
      collection: 'form-submissions',
      overrideAccess: false,
      context,
      data: {
        form: formId,
        submissionData: [{ field: 'message', value: 'Original visitor answer' }],
        workflow: { status: 'closed', notes: 'Public injection must not persist' },
      },
    })
    submissionId = saved.id
    const initial = await payload.findByID({ collection: 'form-submissions', id: saved.id })
    expect(initial.workflow?.notes).toBeFalsy()
    expect(initial.workflow?.status).not.toBe('closed')
    await payload.update({
      collection: 'form-submissions',
      id: saved.id,
      user: users[2],
      overrideAccess: false,
      context,
      data: {
        workflow: {
          status: 'contacted',
          assignedTo: users[2].id,
          followUpAt: new Date().toISOString(),
          notes: 'Staff-only follow-up',
        },
        submissionData: [{ field: 'message', value: 'Attempted rewrite' }],
      },
    })
    const updated = await payload.findByID({ collection: 'form-submissions', id: saved.id })
    expect(updated.workflow?.status).toBe('contacted')
    expect(updated.workflow?.notes).toBe('Staff-only follow-up')
    expect(updated.submissionData?.[0].value).toBe('Original visitor answer')
    const publicRead = await payload
      .find({
        collection: 'form-submissions',
        overrideAccess: false,
        where: { id: { equals: saved.id } },
      })
      .catch(() => null)
    expect(publicRead?.docs || []).toHaveLength(0)
    await expect(
      payload.update({
        collection: 'form-submissions',
        id: saved.id,
        user: users[1],
        overrideAccess: false,
        data: { workflow: { notes: 'Editor must not access private responses' } },
        context,
      }),
    ).rejects.toThrow()
  })
  it('keeps native contact follow-up on its linked inquiry and synchronized submission', async () => {
    const inquiry = await payload.create({
      collection: 'contact-requests',
      context,
      data: {
        reference: `QA-COVERAGE-${marker}`,
        name: 'Coverage QA',
        email: 'qa@example.invalid',
        topic: 'General inquiry',
        message: 'Temporary native form coverage check.',
      },
    })
    inquiryId = inquiry.id
    const linked = (
      await payload.find({
        collection: 'form-submissions',
        where: { contactRequest: { equals: inquiry.id } },
        depth: 0,
      })
    ).docs[0]
    expect(linked).toBeTruthy()
    await expect(
      payload.update({
        collection: 'form-submissions',
        id: linked.id,
        user: users[2],
        overrideAccess: false,
        data: { workflow: { status: 'closed' } },
        context,
      }),
    ).rejects.toThrow()
    await payload.update({
      collection: 'contact-requests',
      id: inquiry.id,
      user: users[2],
      overrideAccess: false,
      context,
      data: { status: 'contacted', notes: 'Reviewed in the panel', assignedTo: users[2].id },
    })
    expect(
      (await payload.findByID({ collection: 'contact-requests', id: inquiry.id })).status,
    ).toBe('contacted')
  })
  it('resolves nested CMS images and preserves disabled modules and intentional empty copy', () => {
    const image = { id: 'asset', url: '/api/media/file/example.webp', alt: 'Example' }
    const sections = serializeSections({
      sample: {
        enabled: false,
        title: '',
        image,
        items: [{ title: 'Card', image }],
        images: [{ image }],
      },
    })
    expect(sections.sample).toMatchObject({
      enabled: false,
      title: '',
      image: image.url,
      items: [{ title: 'Card', image: image.url }],
      images: [image.url],
    })
  })
})
