import type { Field } from 'payload'
export const notificationFields: Field[] = [
  {
    name: 'notificationStatus',
    type: 'select',
    defaultValue: 'pending',
    options: ['pending', 'sent', 'failed', 'not-configured'],
    admin: { readOnly: true },
  },
  { name: 'teamNotifiedAt', type: 'date', admin: { readOnly: true } },
  { name: 'customerNotifiedAt', type: 'date', admin: { readOnly: true } },
  { name: 'notificationAttempts', type: 'number', defaultValue: 0, admin: { readOnly: true } },
  { name: 'nextAttemptAt', type: 'date', admin: { readOnly: true } },
]
