import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { contentEditors } from '@/access/roles'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Post category', plural: 'Post categories' },
  access: {
    create: contentEditors,
    delete: contentEditors,
    read: anyone,
    update: contentEditors,
  },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      label: 'Category name',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
    }),
  ],
}
