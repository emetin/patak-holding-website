import type { CollectionConfig } from 'payload'
import { leasingStaff, administrators } from '@/access/roles'
import { syncSubmission, deleteSubmission } from '@/forms/native'
import { notificationFields } from '@/leasing/notificationFields'
export const ContactRequests: CollectionConfig = {
  slug: 'contact-requests',
  labels: { singular: 'Contact inquiry', plural: 'Contact inquiries' },
  hooks: { afterChange: [syncSubmission('contact')], afterDelete: [deleteSubmission('contact')] },
  admin: {
    group: 'Forms and inquiries',
    useAsTitle: 'name',
    defaultColumns: [
      'reference',
      'name',
      'topic',
      'status',
      'assignedTo',
      'followUpAt',
      'notificationStatus',
    ],
    description:
      'Website contact inquiries. Update status, assign an owner and schedule follow-up. Messages are private.',
  },
  access: { create: () => false, read: leasingStaff, update: leasingStaff, delete: administrators },
  fields: [
    {
      type: 'collapsible',
      label: 'Email delivery',
      admin: { initCollapsed: true },
      fields: notificationFields,
    },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    {
      name: 'topic',
      type: 'select',
      required: true,
      options: ['Project information', 'Commercial property', 'Partnership', 'General inquiry'],
    },
    { name: 'message', type: 'textarea', required: true },
    { name: 'reference', type: 'text', unique: true, required: true, admin: { readOnly: true } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: ['new', 'contacted', 'closed'],
    },
    { name: 'notes', type: 'textarea' },
    {
      name: 'assignedTo',
      type: 'relationship',
      relationTo: 'users',
      filterOptions: { role: { in: ['admin', 'leasing'] } },
    },
    { name: 'followUpAt', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
  ],
}
