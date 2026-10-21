import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { administrators, adminField, hasRole } from '@/access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Team member', plural: 'Team' },
  access: {
    admin: authenticated,
    create: administrators,
    delete: administrators,
    read: ({ req }) =>
      hasRole(req.user, ['admin']) || (req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) =>
      hasRole(req.user, ['admin']) || (req.user ? { id: { equals: req.user.id } } : false),
  },
  admin: {
    group: 'Administration',
    defaultColumns: ['name', 'email'],
    useAsTitle: 'name',
  },
  auth: true,
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Administrator', value: 'admin' },
        { label: 'Content editor', value: 'editor' },
        { label: 'Leasing team', value: 'leasing' },
      ],
      access: { create: adminField, update: adminField },
    },
    {
      name: 'name',
      type: 'text',
    },
  ],
  hooks: {
    beforeChange: [
      async ({ operation, data, req }) => {
        if (
          operation === 'create' &&
          (await req.payload.count({ collection: 'users', overrideAccess: true })).totalDocs === 0
        )
          data.role = 'admin'
        return data
      },
    ],
  },
  timestamps: true,
}
