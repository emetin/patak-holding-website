import type { Payload } from 'payload'

export function mailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_FROM_ADDRESS &&
    (process.env.VERCEL_ENV !== 'preview' || process.env.PREVIEW_EMAIL_RECIPIENT),
  )
}
export async function notifyLeasing(payload: Payload, id: string) {
  const request = await payload.findByID({
    collection: 'leasing-requests',
    id,
    depth: 1,
    overrideAccess: true,
  })
  if (request.notificationStatus === 'sent') return
  if (!mailConfigured()) {
    await payload.update({
      collection: 'leasing-requests',
      id,
      overrideAccess: true,
      data: { notificationStatus: 'not-configured' },
    })
    return
  }
  const lockKey = `mail:${id}`
  let lockId: string
  try {
    const lock = await payload.create({
      collection: 'request-limits',
      overrideAccess: true,
      data: { key: lockKey, expiresAt: new Date(Date.now() + 300000).toISOString() },
    })
    lockId = lock.id
  } catch {
    return
  }
  const attempts = (request.notificationAttempts || 0) + 1
  const project = typeof request.project === 'object' ? request.project.name : 'Project inquiry'
  const unit =
    typeof request.unit === 'object' && request.unit ? request.unit.code : 'No specific residence'
  try {
    if (!request.teamNotifiedAt) {
      await payload.sendEmail({
        to: process.env.LEASING_NOTIFY_EMAIL || 'developer@globaltexusa.com',
        subject: `Leasing inquiry ${request.reference}`,
        text: `Reference: ${request.reference}\nProject: ${project}\nResidence: ${unit}\nName: ${request.name}\nEmail: ${request.email}\nPhone: ${request.phone || '-'}\nMove-in preference: ${request.moveIn || '-'}\nContact preference: ${request.contactPreference}\nViewing format: ${request.viewingMode || 'Discuss with our team'}\nViewing timing / notes: ${request.viewingNotes || '-'}\n\n${request.message || ''}`,
        messageId: `<${request.reference}-team@patakholding.com>`,
      })
      await payload.update({
        collection: 'leasing-requests',
        id,
        overrideAccess: true,
        data: { teamNotifiedAt: new Date().toISOString() },
      })
    }
    if (!request.customerNotifiedAt) {
      await payload.sendEmail({
        to: request.email,
        subject: `Your Patak Holdings inquiry ${request.reference}`,
        text: `Thank you for contacting Patak Holdings.\nYour reference is ${request.reference}. Our team will follow up about your leasing inquiry. This request does not reserve a residence or confirm a viewing.\n\nPatak Holdings\n+1 (305) 751 2343`,
        messageId: `<${request.reference}-customer@patakholding.com>`,
      })
      await payload.update({
        collection: 'leasing-requests',
        id,
        overrideAccess: true,
        data: { customerNotifiedAt: new Date().toISOString() },
      })
    }
    await payload.update({
      collection: 'leasing-requests',
      id,
      overrideAccess: true,
      data: { notificationStatus: 'sent', notificationAttempts: attempts, nextAttemptAt: null },
    })
  } catch {
    await payload.update({
      collection: 'leasing-requests',
      id,
      overrideAccess: true,
      data: {
        notificationStatus: 'failed',
        notificationAttempts: attempts,
        nextAttemptAt: new Date(
          Date.now() + Math.min(3600000, 60000 * 2 ** Math.min(attempts, 6)),
        ).toISOString(),
      },
    })
    payload.logger.warn(
      'A leasing notification failed; its saved record remains available for retry.',
    )
  } finally {
    await payload
      .delete({ collection: 'request-limits', id: lockId, overrideAccess: true })
      .catch(() => payload.logger.warn('Notification lock cleanup will be retried by maintenance.'))
  }
}
