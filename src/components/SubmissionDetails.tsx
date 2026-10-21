import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import { orderedAnswers } from '@/forms/submissionSummary'
import { answerLabels, answerValue } from '@/forms/answerLabels'

const labels: Record<string, string> = {
  reference: 'Reference',
  name: 'Full name',
  email: 'Email address',
  phone: 'Phone number',
  topic: 'Inquiry topic',
  message: 'Message',
  moveIn: 'Preferred move-in date',
  viewingMode: 'Viewing preference',
  viewingNotes: 'Viewing notes',
  contactPreference: 'Preferred contact',
}

export default async function SubmissionDetails({
  id,
  data,
}: {
  id?: string
  data?: { id?: string }
}) {
  const submissionId = id || data?.id
  if (!submissionId) return null
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return null
  const submission = await payload.findByID({
    collection: 'form-submissions',
    id: submissionId,
    user,
    overrideAccess: false,
    depth: 1,
  })
  const form = typeof submission.form === 'object' ? submission.form : null
  const fieldLabels = new Map<string, string>(Object.entries(answerLabels(form)))
  for (const field of form?.fields || []) {
    if ('name' in field && 'label' in field && field.name && typeof field.label === 'string')
      fieldLabels.set(field.name, field.label)
  }
  for (const [key, value] of Object.entries(form?.websiteContent?.fieldLabels || {})) {
    if (value) fieldLabels.set(key, value)
  }
  const request = submission.contactRequest || submission.leasingRequest
  const answers = [...(submission.submissionData || [])]
  for (const field of fieldLabels.keys())
    if (!answers.some((answer) => answer.field === field)) answers.push({ field, value: '' })
  const requestId = request && typeof request === 'object' ? request.id : request
  return (
    <section className="patak-submission-details" aria-label="Submitted answers">
      <div className="patak-submission-heading">
        <h2>{form?.title || 'Submitted answers'}</h2>
        {requestId && (
          <Link
            href={`/admin/collections/${submission.contactRequest ? 'contact-requests' : 'leasing-requests'}/${requestId}`}
          >
            Manage inquiry →
          </Link>
        )}
      </div>
      <dl>
        {orderedAnswers(answers).map((answer, index) => (
          <div
            key={answer.id || index}
            className={
              ['message', 'viewingNotes'].includes(answer.field) || answer.value.length > 160
                ? 'patak-submission-wide'
                : undefined
            }
          >
            <dt>
              {fieldLabels.get(answer.field) ||
                labels[answer.field] ||
                answer.field.replace(/[_-]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')}
            </dt>
            <dd>{answerValue(answer.field, answer.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
