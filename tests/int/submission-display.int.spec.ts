// @vitest-environment node
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'

const mocks = vi.hoisted(() => ({ auth: vi.fn(), findByID: vi.fn() }))
vi.mock('next/headers', () => ({ headers: async () => new Headers() }))
vi.mock('@payload-config', () => ({ default: {} }))
vi.mock('payload', () => ({ getPayload: async () => mocks }))
import SubmissionDetails from '@/components/SubmissionDetails'
import { orderedAnswers, submissionSummary } from '@/forms/submissionSummary'
import { answerLabels, answerValue } from '@/forms/answerLabels'
import type { Form } from '@/payload-types'

describe('Readable submission details', () => {
  it('uses each form label and includes empty native fields', () => {
    const contact = answerLabels({
      integration: 'contact',
      websiteContent: { fieldLabels: { phone: 'Contact telephone', message: 'Tell us more' } },
    } as Form)
    expect(contact.phone).toBe('Contact telephone')
    expect(contact.message).toBe('Tell us more')
    expect(contact.email).toBe('Email address')
    const leasing = answerLabels({ integration: 'leasing' } as Form)
    expect(leasing.unit).toBe('Residence preference')
    expect(leasing.viewingNotes).toBe('Preferred viewing time or questions')
    expect(answerValue('phone', '')).toBe('Not provided')
    expect(answerValue('viewingMode', 'none')).toBe('Discuss with our team')
    expect(
      answerLabels({
        integration: 'custom',
        fields: [{ blockType: 'text', name: 'company', label: 'Organization' }],
      } as Form).company,
    ).toBe('Organization')
  })
  it('puts contact details before the message and reference', () => {
    const answers = [
      { field: 'reference', value: 'REF' },
      { field: 'message', value: 'Message' },
      { field: 'email', value: 'person@example.invalid' },
      { field: 'phone', value: '123' },
      { field: 'name', value: 'Test Person' },
    ]
    expect(orderedAnswers(answers).map((answer) => answer.field)).toEqual([
      'name',
      'phone',
      'email',
      'message',
      'reference',
    ])
    expect(submissionSummary(answers)).toEqual({
      senderName: 'Test Person',
      senderPhone: '123',
      senderEmail: 'person@example.invalid',
      messagePreview: 'Message',
    })
    expect(answers[0].field).toBe('reference')
  })
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.auth.mockResolvedValue({ user: { id: 'staff' } })
    mocks.findByID.mockResolvedValue({
      form: { title: 'Contact', fields: [{ name: 'company', label: 'Company name' }] },
      contactRequest: 'inquiry',
      submissionData: [
        { field: 'email', value: 'test@example.invalid' },
        { field: 'company', value: 'Example company' },
        { field: 'message', value: 'Full submitted message without collapsed rows.' },
      ],
    })
  })
  it('renders all answers with readable labels and the inquiry link', async () => {
    const html = renderToStaticMarkup(await SubmissionDetails({ id: 'submission' }))
    expect(html).toContain('Email address')
    expect(html).toContain('Company name')
    expect(html).toContain('Full submitted message without collapsed rows.')
    expect(html).toContain('/admin/collections/contact-requests/inquiry')
    expect(html).not.toContain('Submission Datum')
    expect(html).not.toContain('<details')
    expect(mocks.findByID).toHaveBeenCalledWith(
      expect.objectContaining({ overrideAccess: false, user: { id: 'staff' } }),
    )
  })
  it('does not fetch private answers without an authenticated user', async () => {
    mocks.auth.mockResolvedValue({ user: null })
    expect(await SubmissionDetails({ id: 'submission' })).toBeNull()
    expect(mocks.findByID).not.toHaveBeenCalled()
  })
})
