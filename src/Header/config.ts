import { contentEditors } from '@/access/roles'
import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header',
  admin: {
    group: 'Website management',
    description: 'Website header navigation. Edit link labels and their order here.',
  },
  access: {
    read: () => true,
    update: contentEditors,
  },
  fields: [
    { name: 'cmsContentVersion', type: 'number', admin: { hidden: true } },
    {
      name: 'navItems',
      label: 'Navigation links',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
    { name: 'actionLabel', label: 'Header button label', type: 'text' },
    { name: 'actionUrl', label: 'Header button URL', type: 'text' },
    {
      name: 'showSearch',
      label: 'Show search link',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
