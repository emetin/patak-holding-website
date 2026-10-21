import type { CollectionConfig } from 'payload'
import { administrators, leasingStaff } from '@/access/roles'

export const NewsletterSubscribers: CollectionConfig = {
  slug: 'newsletter-subscribers',
  labels: { singular: 'Newsletter subscriber', plural: 'Newsletter subscribers' },
  admin: {
    group: 'Forms and inquiries',
    useAsTitle: 'email',
    defaultColumns: ['email', 'status', 'createdAt'],
    description:
      'Newsletter sign-ups collected from the website footer. Email campaigns are managed separately.',
  },
  access: { create: () => false, read: leasingStaff, update: leasingStaff, delete: administrators },
  fields: [
    { name: 'email', type: 'email', required: true, unique: true, admin: { readOnly: true } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'subscribed',
      options: ['subscribed', 'unsubscribed'],
    },
    { name: 'consentedAt', type: 'date', required: true, admin: { readOnly: true } },
    { name: 'consentText', type: 'textarea', required: true, admin: { readOnly: true } },
    { name: 'source', type: 'text', defaultValue: 'Website footer', admin: { readOnly: true } },
  ],
}
