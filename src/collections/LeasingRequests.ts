import type { CollectionConfig } from 'payload'
import { leasingStaff } from '@/access/roles'
import { syncSubmission, deleteSubmission } from '@/forms/native'

export const LeasingRequests: CollectionConfig = {
  slug: 'leasing-requests',
  hooks: { afterChange: [syncSubmission('leasing')], afterDelete: [deleteSubmission('leasing')] },
  labels: { singular: 'Leasing inquiry', plural: 'Leasing inquiries' },
  access: { create: () => false, read: leasingStaff, update: leasingStaff, delete: leasingStaff },
  admin: {
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'name', 'status', 'unit', 'createdAt', 'notificationStatus'],
    group: 'Forms and inquiries',
  },
  fields: [
    { name: 'reference', type: 'text', required: true, unique: true, admin: { readOnly: true } },
    { name: 'idempotencyKey', type: 'text', required: true, unique: true, admin: { hidden: true } },
    { name: 'payloadHash', type: 'text', required: true, admin: { hidden: true } },
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true },
    { name: 'unit', type: 'relationship', relationTo: 'units' },
    { name: 'moveIn', type: 'date' },
    {
      name: 'viewingMode',
      label: 'Requested viewing format',
      type: 'select',
      options: [
        { label: 'Discuss with our team', value: 'none' },
        { label: 'In person', value: 'in-person' },
        { label: 'Remote, if available', value: 'remote' },
      ],
      defaultValue: 'none',
    },
    { name: 'viewingNotes', label: 'Viewing timing / notes', type: 'textarea', maxLength: 300 },
    {
      name: 'contactPreference',
      type: 'select',
      options: ['email', 'phone'],
      defaultValue: 'email',
    },
    { name: 'message', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      required: true,
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Viewing planned', value: 'viewing' },
        { label: 'Application', value: 'application' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    { name: 'assignedTo', type: 'relationship', relationTo: 'users' },
    { name: 'followUpAt', type: 'date' },
    { name: 'internalNotes', type: 'textarea' },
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
    { name: 'processingUntil', type: 'date', admin: { hidden: true } },
    { name: 'nextAttemptAt', type: 'date', admin: { readOnly: true } },
  ],
  timestamps: true,
}

// A persistent, atomic uniqueness gate for spam limiting across Function instances.
export const RequestLimits: CollectionConfig = {
  slug: 'request-limits',
  admin: { hidden: true },
  access: { create: () => false, read: () => false, update: () => false, delete: () => false },
  fields: [
    { name: 'key', type: 'text', required: true, unique: true },
    { name: 'expiresAt', type: 'date', required: true, index: true },
  ],
}
