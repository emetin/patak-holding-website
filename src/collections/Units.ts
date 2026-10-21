import type { CollectionConfig } from 'payload'
import { contentEditors, publishedOrEditor, hasRole } from '@/access/roles'
import { revalidatePath, revalidateTag } from '@/utilities/revalidate'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Units: CollectionConfig = {
  slug: 'units',
  labels: { singular: 'Residence', plural: 'Residences' },
  access: {
    create: contentEditors,
    update: contentEditors,
    delete: contentEditors,
    read: publishedOrEditor,
  },
  admin: {
    useAsTitle: 'code',
    defaultColumns: ['code', 'project', 'availability'],
    group: 'Leasing',
    description:
      'Publish verified residence details to create a dedicated page. Drafts and private prices remain restricted.',
    preview: (doc, { req }) =>
      generatePreviewPath({ collection: 'units', slug: String(doc.slug || ''), req }),
  },
  fields: [
    { name: 'code', type: 'text', required: true, unique: true },
    {
      name: 'slug',
      label: 'Page URL slug',
      type: 'text',
      unique: true,
      required: true,
      admin: {
        description:
          'Generated from the residence code on first save. Keep this stable after publication.',
      },
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) ||
        'Use lowercase letters, numbers and hyphens.',
    },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    {
      type: 'collapsible',
      label: 'Residence page',
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', label: 'Display name (optional)', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'cover',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        {
          name: 'gallery',
          type: 'array',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
              filterOptions: { mimeType: { contains: 'image/' } },
            },
          ],
        },
        { name: 'seoTitle', type: 'text' },
        { name: 'seoDescription', type: 'textarea' },
      ],
    },
    {
      name: 'availability',
      type: 'select',
      required: true,
      defaultValue: 'inquire',
      options: [
        { label: 'Contact us for availability', value: 'inquire' },
        { label: 'Available', value: 'available' },
        { label: 'Reserved', value: 'reserved' },
        { label: 'Leased', value: 'leased' },
      ],
    },
    { name: 'bedrooms', type: 'number', min: 0, required: true },
    { name: 'bathrooms', type: 'number', min: 0, required: true },
    { name: 'carSpaces', type: 'number', min: 0 },
    { name: 'area', type: 'number', min: 0 },
    { name: 'areaUnit', type: 'select', options: ['sq ft', 'm²'] },
    {
      name: 'monthlyRent',
      type: 'number',
      min: 0,
      access: {
        read: ({ req, doc }) =>
          hasRole(req.user, ['admin', 'editor', 'leasing']) || doc?.showPrice === true,
      },
    },
    { name: 'currency', type: 'select', options: ['USD', 'TRY'], defaultValue: 'USD' },
    { name: 'showPrice', type: 'checkbox', defaultValue: false },
    {
      name: 'floorPlan',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: {
          in: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf'],
        },
      },
    },
    { name: 'features', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
  ],
  versions: { drafts: true, maxPerDoc: 25 },
  hooks: {
    beforeValidate: [
      ({ data, originalDoc }) => {
        if (!data || data.slug || originalDoc?.slug) return data
        return {
          ...data,
          slug: String(data.code || originalDoc?.code || '')
            .normalize('NFKD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        }
      },
    ],
    afterChange: [
      ({ req }) => {
        if (!req.context.disableRevalidate) {
          revalidatePath('/', 'layout')
          revalidateTag('pages-sitemap', 'max')
        }
      },
    ],
    afterDelete: [
      ({ req }) => {
        if (!req.context.disableRevalidate) {
          revalidatePath('/', 'layout')
          revalidateTag('pages-sitemap', 'max')
        }
      },
    ],
  },
}
