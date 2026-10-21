import type { ListViewServerProps } from 'payload'
import { Gutter } from '@payloadcms/ui'
import Link from 'next/link'
import { answerLabels, answerValue } from '@/forms/answerLabels'
import { orderedAnswers } from '@/forms/submissionSummary'

export default async function SubmissionList({ payload, user, searchParams }: ListViewServerProps) {
  if (!user) return null
  const formId = typeof searchParams?.formId === 'string' ? searchParams.formId : undefined
  const forms = await payload.find({
    collection: 'forms',
    pagination: false,
    depth: 0,
    overrideAccess: false,
    user,
  })
  const selected = forms.docs.find((form) => form.id === formId)
  if (!selected) {
    const newsletter = await payload.count({
      collection: 'newsletter-subscribers',
      overrideAccess: false,
      user,
    })
    const rows = await Promise.all(
      forms.docs.map(async (form) => ({
        form,
        count: (
          await payload.count({
            collection: 'form-submissions',
            where: { form: { equals: form.id } },
            overrideAccess: false,
            user,
          })
        ).totalDocs,
      })),
    )
    return (
      <Gutter className="patak-submission-list">
        <h1>Form submissions</h1>
        <p>Select a form to read its submitted answers.</p>
        <div className="patak-form-overview">
          {rows.map(({ form, count }) => (
            <section key={form.id}>
              <h2>{form.title}</h2>
              <p>
                {count} {count === 1 ? 'submission' : 'submissions'}
              </p>
              <Link href={`?formId=${encodeURIComponent(form.id)}`}>View submissions →</Link>
            </section>
          ))}
          <section>
            <h2>Newsletter</h2>
            <p>{newsletter.totalDocs} subscribers</p>
            <Link href="/admin/collections/newsletter-subscribers">View subscribers →</Link>
          </section>
        </div>
      </Gutter>
    )
  }
  const page = Math.max(1, Number(searchParams?.page) || 1)
  const submissions = await payload.find({
    collection: 'form-submissions',
    where: { form: { equals: selected.id } },
    sort: '-createdAt',
    limit: 25,
    page,
    depth: 0,
    overrideAccess: false,
    user,
  })
  const labels = answerLabels(selected)
  for (const submission of submissions.docs)
    for (const answer of submission.submissionData || [])
      if (!(answer.field in labels)) labels[answer.field] = answer.field.replace(/[_-]/g, ' ')
  const columns = orderedAnswers(Object.entries(labels).map(([field, value]) => ({ field, value })))
  return (
    <Gutter className="patak-submission-list">
      <Link href="/admin/collections/form-submissions">← All forms</Link>
      <h1>{selected.title}</h1>
      <p>
        {submissions.totalDocs} submissions · All answers shown below. Open a submission for inquiry
        tracking.
      </p>
      <div className="patak-submission-table">
        <table>
          <thead>
            <tr>
              {columns.map(({ field, value }) => (
                <th key={field}>{value}</th>
              ))}
              <th>Submitted</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {submissions.docs.map((submission) => (
              <tr key={submission.id}>
                {columns.map(({ field }) => (
                  <td key={field}>
                    {answerValue(
                      field,
                      submission.submissionData?.find((answer) => answer.field === field)?.value,
                    )}
                  </td>
                ))}
                <td>
                  {new Date(submission.createdAt).toLocaleString('en-US', {
                    timeZone: 'Europe/Istanbul',
                  })}
                </td>
                <td>
                  <Link href={`/admin/collections/form-submissions/${submission.id}`}>
                    View submission →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!submissions.totalDocs && <p>No submissions yet.</p>}
      <nav aria-label="Submission pages">
        {submissions.hasPrevPage && (
          <Link href={`?formId=${selected.id}&page=${page - 1}`}>Previous</Link>
        )}
        <span>
          Page {page} of {submissions.totalPages || 1}
        </span>
        {submissions.hasNextPage && (
          <Link href={`?formId=${selected.id}&page=${page + 1}`}>Next</Link>
        )}
      </nav>
    </Gutter>
  )
}
