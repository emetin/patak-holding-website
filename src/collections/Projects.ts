import type { CollectionConfig } from 'payload'
import { contentEditors, publishedOrEditor } from '@/access/roles'
import { revalidatePath } from 'next/cache'
import { revalidateTag } from 'next/cache'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { projectSections, sectionFields } from '@/content/cms/sections'
import { experienceField } from '@/content/cms/experience'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  access: {
    create: contentEditors,
    update: contentEditors,
    delete: contentEditors,
    read: publishedOrEditor,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'status', 'location', 'order'],
    group: 'Content',
    description:
      'Edit project information, photography and page sections here. Featured projects and slide text control the homepage presentation. Preview before publishing.',
    preview: (doc, { req }) =>
      generatePreviewPath({ collection: 'projects', slug: String(doc.slug || ''), req }),
  },
  fields: [
    { name: 'enrichmentVersion', type: 'number', admin: { hidden: true } },
    { name: 'cmsContentVersion', type: 'number', admin: { hidden: true } },
    { name: 'name', label: 'Project name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      validate: (value: unknown) =>
        (typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) ||
        'Use lowercase letters, numbers and hyphens.',
    },
    { name: 'location', label: 'City / region', type: 'text', required: true },
    {
      name: 'address',
      label: 'Verified street address',
      type: 'text',
      admin: {
        description:
          'Enter a verified street address only. Leave empty for concepts or unconfirmed addresses.',
      },
    },
    {
      name: 'type',
      label: 'Project type',
      type: 'select',
      options: ['Residential', 'Commercial', 'Office & showroom', 'Hospitality'],
      required: true,
    },
    {
      name: 'status',
      label: 'Project status',
      type: 'select',
      options: [
        'Completed',
        'Under construction',
        { label: 'Concept', value: 'Concept & prototype' },
      ],
      required: true,
    },
    { name: 'leasing', label: 'Accept leasing inquiries', type: 'checkbox', defaultValue: false },
    { name: 'description', label: 'Project description', type: 'textarea', required: true },
    experienceField,
    {
      name: 'content',
      label: 'Project page sections',
      type: 'group',
      admin: {
        condition: (data) => data.slug !== 'baran-townhouses',
        description:
          'Edit Baran page sections in Pages → Baran Townhouses / Leasing. Manage project photography and technical information here.',
      },
      fields: Object.entries(projectSections).map(([name, definition]) => ({
        type: 'collapsible',
        label: definition.label,
        admin: { initCollapsed: true },
        fields: [{ name, type: 'group', label: false, fields: sectionFields(definition.seed) }],
      })),
    },
    {
      name: 'cover',
      label: 'Cover image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image/' } },
    },
    {
      name: 'gallery',
      label: 'Photo gallery',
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
    {
      name: 'featured',
      label: 'Feature in homepage slides',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'heroTitle',
      label: 'Homepage slide heading',
      type: 'textarea',
      admin: { description: 'Line breaks are preserved on the homepage slide.' },
    },
    { name: 'heroDescription', label: 'Homepage slide description', type: 'textarea' },
    {
      name: 'order',
      label: 'Display order (lowest first)',
      type: 'number',
      defaultValue: 0,
      index: true,
    },
    { name: 'seoTitle', type: 'text' },
    { name: 'seoDescription', type: 'textarea' },
  ],
  versions: { drafts: { autosave: { interval: 1000 } }, maxPerDoc: 25 },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (operation !== 'create' || !data) return data
        const content = { ...data.content }
        for (const [key, definition] of Object.entries(projectSections)) {
          const seed = { ...definition.seed }
          if (key === 'overview' && data.status === 'Concept & prototype') {
            seed.title = 'An idea taking shape.'
            seed.text =
              'This project is in the concept and prototype stage. Images are illustrative; no booking or completion date is offered.'
          }
          content[key] = { enabled: true, ...seed, ...content[key] }
        }
        return { ...data, content, cmsContentVersion: 1 }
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
