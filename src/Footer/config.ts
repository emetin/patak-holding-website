import { contentEditors } from '@/access/roles'
import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  admin: {
    group: 'Website management',
    description: 'All footer links and text. Phone, address and logo come from Company settings.',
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
      maxRows: 10,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
    { name: 'tagline', label: 'Tagline below the logo', type: 'textarea' },
    { name: 'description', label: 'Business description', type: 'text' },
    { name: 'officeLabel', label: 'Office heading', type: 'text' },
    { name: 'copyright', label: 'Copyright text (year added automatically)', type: 'text' },
    { name: 'locations', label: 'Countries / locations', type: 'text' },
    {
      name: 'newsletter',
      type: 'group',
      label: 'Newsletter column',
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: true },
        { name: 'heading', type: 'text', defaultValue: 'Stay in the loop.' },
        {
          name: 'description',
          type: 'textarea',
          defaultValue: 'Project stories and updates from Patak Holdings, delivered to your inbox.',
        },
        { name: 'emailLabel', type: 'text', defaultValue: 'Email address' },
        { name: 'button', type: 'text', defaultValue: 'Subscribe' },
        {
          name: 'consent',
          type: 'textarea',
          defaultValue:
            'I agree to receive project news and updates by email. I can unsubscribe at any time.',
        },
        {
          name: 'success',
          type: 'text',
          defaultValue: 'Thank you. Your subscription has been saved.',
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
