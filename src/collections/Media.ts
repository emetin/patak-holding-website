import { protectReferencedMedia } from './protectReferencedMedia'
import { revalidatePath } from 'next/cache'
import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { contentEditors } from '@/access/roles'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image / file', plural: 'Media' },
  admin: {
    group: 'Content',
    defaultColumns: ['filename', 'kind', 'alt', 'updatedAt'],
    description:
      'Website images and files. After uploading, select the file in the relevant page or project image field.',
  },
  folders: true,
  hooks: {
    beforeDelete: [protectReferencedMedia],
    afterChange: [
      ({ req }) => {
        if (!req.context.disableRevalidate) revalidatePath('/', 'layout')
      },
    ],
  },
  access: {
    create: contentEditors,
    delete: contentEditors,
    read: anyone,
    update: contentEditors,
  },
  fields: [
    { name: 'usage', type: 'ui', admin: { components: { Field: '@/components/MediaUsage' } } },
    { name: 'sourceUrl', label: 'Source / reference URL', type: 'text' },
    { name: 'credit', label: 'Creator / credit', type: 'text' },
    {
      name: 'rightsNotes',
      label: 'Publication rights / internal notes',
      type: 'textarea',
      access: {
        read: ({ req }) => Boolean(req.user),
        create: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
      },
    },
    { name: 'sourceKey', type: 'text', unique: true, index: true, admin: { hidden: true } },
    {
      name: 'kind',
      type: 'select',
      options: ['photograph', 'render', 'concept', 'floor-plan', 'brand', 'film', 'brochure'],
      defaultValue: 'photograph',
      required: true,
    },
    { name: 'project', type: 'relationship', relationTo: 'projects' },
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
  ],
  upload: {
    formatOptions: { format: 'webp', options: { quality: 85 } },
    withMetadata: false,
    mimeTypes: [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'application/pdf',
      'video/mp4',
      'video/webm',
    ],
    // Upload to the public/media directory in Next.js making them publicly accessible even outside of Payload
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
}
