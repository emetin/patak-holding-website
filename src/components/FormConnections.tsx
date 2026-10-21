import React from 'react'
import Link from 'next/link'
import type { ServerProps } from 'payload'
export default function FormConnections({
  data,
}: Partial<ServerProps> & { data?: { integration?: string; id?: string } }) {
  const native = data?.integration && data.integration !== 'custom'
  const submissionsPath = data?.id
    ? `/admin/collections/form-submissions?formId=${encodeURIComponent(data.id)}`
    : '/admin/collections/form-submissions'
  return (
    <div
      style={{
        padding: '12px 16px',
        border: '1px solid var(--theme-elevation-200)',
        borderRadius: 6,
        marginBottom: 24,
      }}
    >
      {native ? (
        <>
          <strong>Edit the form text below, then select Save.</strong>
          <p>
            You are already in Edit view. Website content, field labels and the submit button are
            editable. The connected form&apos;s field structure is fixed.
          </p>
          <a
            href={
              data?.integration === 'leasing'
                ? '/baran-townhouses#leasing'
                : '/contactus#contact-inquiry'
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            Open form on website ↗
          </a>
        </>
      ) : (
        <>
          <strong>Custom form</strong>
          <p>
            Build your fields, then add a Form block to a flexible page and select this form.
            Answers appear in Form submissions.
          </p>
        </>
      )}
      <p>
        <Link href={submissionsPath}>View submissions for this form →</Link>
      </p>
    </div>
  )
}
