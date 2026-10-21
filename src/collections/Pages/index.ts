import type { CollectionConfig } from 'payload'

import { contentEditors, publishedOrEditor } from '@/access/roles'
import { isPatakSlug } from '@/content/patak'
import { pageSectionFields } from '@/content/cms/sections'

import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  access: {
    create: contentEditors,
    delete: contentEditors,
    read: publishedOrEditor,
    update: contentEditors,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    group: 'Content',
    description:
      'Open an existing page by name to edit its content while preserving the design. Use flexible blocks for new pages, then add a link in Header or Footer.',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    { name: 'editorialVersion', type: 'number', admin: { hidden: true } },
    { name: 'enrichmentVersion', type: 'number', admin: { hidden: true } },
    { name: 'cmsContentVersion', type: 'number', admin: { hidden: true } },
    {
      name: 'presentation',
      label: 'Page layout',
      type: 'select',
      options: [
        { label: 'Designed website layout', value: 'patak' },
        { label: 'New page / flexible blocks', value: 'blocks' },
      ],
      defaultValue: 'blocks',
      required: true,
      admin: {
        description:
          'Keep the designed layout for existing pages. Use flexible blocks to build content at new URLs.',
      },
    },
    {
      name: 'title',
      label: 'Page name (in the panel)',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Page content',
          admin: {
            condition: (data) => data.presentation === 'patak' && isPatakSlug(data.slug || ''),
          },
          fields: [
            {
              name: 'pageConnections',
              type: 'ui',
              admin: { components: { Field: '@/components/PageConnections' } },
            },
            {
              name: 'websiteContent',
              type: 'group',
              label: 'Hero section',
              fields: [
                {
                  name: 'heading',
                  label: 'Website heading',
                  type: 'textarea',
                  admin: {
                    description: 'Displayed at the top of the page. Line breaks are preserved.',
                  },
                },
                { name: 'introduction', label: 'Introduction', type: 'textarea' },
                {
                  name: 'eyebrow',
                  label: 'Eyebrow label',
                  type: 'text',
                  admin: {
                    condition: (data) =>
                      ['who-we-are', 'about-us', 'contactus'].includes(data.slug),
                  },
                },
                {
                  name: 'caption',
                  label: 'Image caption',
                  type: 'text',
                  admin: {
                    condition: (data) =>
                      ['who-we-are', 'about-us', 'contactus'].includes(data.slug),
                  },
                },
                {
                  name: 'button',
                  label: 'Primary link label',
                  type: 'text',
                  admin: {
                    condition: (data) =>
                      ['who-we-are', 'about-us', 'contactus', 'baran-townhouses'].includes(
                        data.slug,
                      ),
                  },
                },
                {
                  name: 'secondaryButton',
                  label: 'Phone link label',
                  type: 'text',
                  admin: { condition: (data) => data.slug === 'contactus' },
                },
                {
                  name: 'heroImage',
                  label: 'Hero image',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    condition: (data) =>
                      ['who-we-are', 'about-us', 'contactus'].includes(data.slug),
                  },
                },
                {
                  name: 'storyTitle',
                  type: 'textarea',
                  admin: { hidden: true },
                },
                {
                  name: 'storyLead',
                  type: 'textarea',
                  admin: { hidden: true },
                },
                {
                  name: 'storyBody',
                  type: 'textarea',
                  admin: {
                    description: 'Separate paragraphs with a blank line.',
                    hidden: true,
                  },
                },
              ],
            },
            { name: 'sections', label: false, type: 'group', fields: pageSectionFields },
            {
              name: 'additionalSections',
              label: 'Additional sections (optional)',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock],
              admin: {
                initCollapsed: true,
                description:
                  'Add optional content to the designed page. Edit existing sections using the fields above. Additional blocks can be reordered within this area.',
              },
            },
          ],
        },
        {
          fields: [hero],
          label: 'Hero',
          admin: {
            condition: (data) => data.presentation === 'blocks' || !isPatakSlug(data.slug || ''),
          },
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock, Archive, FormBlock],
              required: false,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
          admin: {
            condition: (data) => data.presentation === 'blocks' || !isPatakSlug(data.slug || ''),
          },
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
