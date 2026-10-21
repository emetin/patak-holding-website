import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin, APIError } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'

import { Page, Post } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { contentEditors, leasingStaff, administrators, hasRole } from '@/access/roles'
import { revalidatePath } from 'next/cache'
import { submissionSummary } from '@/forms/submissionSummary'

const generateTitle: GenerateTitle<Post | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Patak Holdings` : 'Patak Holdings'
}

const generateURL: GenerateURL<Post | Page> = ({ doc, collectionSlug }) => {
  const url = getServerSideURL()

  return !doc?.slug || doc.slug === 'home'
    ? url
    : `${url}${collectionSlug === 'posts' ? '/posts' : ''}/${doc.slug}`
}

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'posts'],
    overrides: {
      admin: { hidden: true },
      access: { create: contentEditors, update: contentEditors, delete: contentEditors },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: ['categories'],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      labels: { singular: 'Form', plural: 'Forms' },
      admin: {
        group: 'Forms and inquiries',
        description:
          'Website Contact and Leasing forms are connected here. Custom forms can be placed in a page Form block.',
        defaultColumns: ['title', 'integration', 'updatedAt'],
      },
      access: { create: contentEditors, update: contentEditors, delete: contentEditors },
      hooks: {
        beforeChange: [
          ({ data, originalDoc, req }) => {
            if (
              !req.context.nativeFormSync &&
              data.integration &&
              data.integration !== (originalDoc?.integration || 'custom')
            )
              throw new APIError('System form integration cannot be changed.', 400)
            if (
              !req.context.nativeFormSync &&
              data.integrationKey !== undefined &&
              data.integrationKey !== originalDoc?.integrationKey
            )
              throw new APIError('System form identity cannot be changed.', 400)
            if (
              originalDoc?.integration &&
              originalDoc.integration !== 'custom' &&
              !req.context.nativeFormSync
            ) {
              data.fields = originalDoc.fields
              data.emails = originalDoc.emails
              data.confirmationType = originalDoc.confirmationType
            }
            return data
          },
        ],
        beforeDelete: [
          async ({ id, req }) => {
            const doc = await req.payload.findByID({
              collection: 'forms',
              id,
              req,
              overrideAccess: true,
            })
            if (doc.integration && doc.integration !== 'custom')
              throw new APIError('Connected website forms cannot be deleted.', 400)
          },
        ],
        afterChange: [
          ({ doc, req }) => {
            if (!req.context.disableRevalidate) revalidatePath('/', 'layout')
            return doc
          },
        ],
      },
      fields: ({ defaultFields }) => {
        return [
          {
            name: 'integration',
            type: 'select',
            defaultValue: 'custom',
            options: ['custom', 'contact', 'leasing'],
            admin: { readOnly: true, position: 'sidebar' },
          },
          {
            name: 'integrationKey',
            type: 'text',
            unique: true,
            index: true,
            admin: { hidden: true },
          },
          {
            name: 'connections',
            type: 'ui',
            admin: { components: { Field: '@/components/FormConnections' } },
          },
          {
            name: 'websiteContent',
            type: 'group',
            admin: {
              condition: (data) => Boolean(data.integration && data.integration !== 'custom'),
            },
            fields: [
              { name: 'managementVersion', type: 'number', admin: { hidden: true } },
              { name: 'heading', type: 'text' },
              { name: 'introduction', type: 'textarea' },
              { name: 'successMessage', type: 'textarea' },
              {
                name: 'successHeading',
                type: 'text',
                defaultValue: 'Your inquiry has been saved.',
              },
              { name: 'savingLabel', type: 'text', defaultValue: 'Saving your inquiry…' },
              { name: 'referenceLabel', type: 'text', defaultValue: 'Reference' },
              { name: 'messagePlaceholder', type: 'textarea' },
              {
                name: 'viewingPlaceholder',
                type: 'text',
                defaultValue: 'For example, weekday afternoons',
              },
              { name: 'optionalLabel', type: 'text', defaultValue: 'Optional' },
              {
                name: 'viewingHelp',
                type: 'text',
                defaultValue: 'Optional · our team will confirm arrangements',
              },
              { name: 'privacyText', type: 'textarea' },
              {
                name: 'fieldLabels',
                type: 'group',
                fields: [
                  'name',
                  'email',
                  'phone',
                  'message',
                  'topic',
                  'unit',
                  'moveIn',
                  'viewingMode',
                  'viewingNotes',
                  'contactPreference',
                ].map((name) => ({
                  name,
                  type: 'text' as const,
                  admin: {
                    condition: (data: { integration?: string }) =>
                      [
                        'unit',
                        'moveIn',
                        'contactPreference',
                        'viewingMode',
                        'viewingNotes',
                      ].includes(name)
                        ? data.integration === 'leasing'
                        : name === 'topic'
                          ? data.integration === 'contact'
                          : true,
                  },
                })),
              },
            ],
          },
          ...defaultFields.map((field) => {
            if (
              'name' in field &&
              ['fields', 'emails', 'confirmationType', 'confirmationMessage', 'redirect'].includes(
                field.name || '',
              )
            ) {
              const originalCondition = field.admin?.condition
              field.admin ||= {}
              field.admin.condition = (data, sibling, context) =>
                (!data.integration || data.integration === 'custom') &&
                (!originalCondition || originalCondition(data, sibling, context))
            }
            if ('name' in field && field.name === 'confirmationMessage') {
              return {
                ...field,
                editor: lexicalEditor({
                  features: ({ rootFeatures }) => {
                    return [
                      ...rootFeatures,
                      FixedToolbarFeature(),
                      HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    ]
                  },
                }),
              }
            }
            return field
          }),
        ]
      },
    },
    formSubmissionOverrides: {
      labels: { singular: 'Form submission', plural: 'Form submissions' },
      admin: {
        components: { views: { list: { Component: '@/components/SubmissionList' } } },
        group: 'Forms and inquiries',
        defaultColumns: [
          'senderName',
          'senderPhone',
          'senderEmail',
          'messagePreview',
          'form',
          'createdAt',
        ],
        useAsTitle: 'senderName',
        listSearchableFields: ['senderName', 'senderPhone', 'senderEmail', 'messagePreview'],
        description:
          'Review all answers. Track custom forms here; connected Contact and Leasing forms are followed up in their linked inquiry.',
      },
      access: {
        read: leasingStaff,
        update: ({ req }) =>
          hasRole(req.user, ['admin', 'leasing']) ? { sourceKey: { exists: false } } : false,
        delete: administrators,
      },
      fields: ({ defaultFields }) => [
        ...[
          ['senderName', 'Full name'],
          ['senderPhone', 'Phone'],
          ['senderEmail', 'Email'],
          ['messagePreview', 'Message'],
        ].map(([name, label]) => ({
          name,
          label,
          type: 'text' as const,
          admin: { readOnly: true, condition: () => false },
          access: { create: () => false, update: () => false },
        })),
        {
          name: 'answerSummary',
          type: 'ui',
          admin: { components: { Field: '@/components/SubmissionDetails' } },
        },
        ...defaultFields.map((field) => {
          if ('name' in field && field.type !== 'ui')
            field.access = { ...field.access, update: () => false }
          field.admin = { ...field.admin, readOnly: true, hidden: true }
          return field
        }),
        {
          name: 'workflow',
          label: 'Custom form follow-up',
          type: 'group',
          admin: {
            condition: (data) => !data.sourceKey,
            description: 'Private staff tracking. Original submitted answers remain unchanged.',
          },
          access: {
            create: () => false,
            read: ({ req }) => hasRole(req.user, ['admin', 'leasing']),
            update: ({ req }) => hasRole(req.user, ['admin', 'leasing']),
          },
          fields: [
            {
              name: 'status',
              type: 'select',
              defaultValue: 'new',
              options: ['new', 'contacted', 'closed'],
            },
            {
              name: 'assignedTo',
              type: 'relationship',
              relationTo: 'users',
              filterOptions: { role: { in: ['admin', 'leasing'] } },
            },
            {
              name: 'followUpAt',
              type: 'date',
              admin: { date: { pickerAppearance: 'dayAndTime' } },
            },
            { name: 'notes', type: 'textarea' },
          ],
        },
        { name: 'sourceKey', type: 'text', unique: true, index: true, admin: { hidden: true } },
        {
          name: 'contactRequest',
          type: 'relationship',
          relationTo: 'contact-requests',
          admin: { readOnly: true, hidden: true },
        },
        {
          name: 'leasingRequest',
          type: 'relationship',
          relationTo: 'leasing-requests',
          admin: { readOnly: true, hidden: true },
        },
      ],
      hooks: {
        beforeChange: [
          ({ data, originalDoc }) => ({
            ...data,
            ...submissionSummary(data?.submissionData || originalDoc?.submissionData || []),
          }),
        ],
        beforeDelete: [
          async ({ id, req }) => {
            const doc = await req.payload.findByID({
              collection: 'form-submissions',
              id,
              req,
              overrideAccess: true,
            })
            if (doc.sourceKey && !req.context.nativeFormSync)
              throw new APIError(
                'Delete the linked Contact or Leasing request to remove its connected submission.',
                400,
              )
          },
        ],
        beforeValidate: [
          async ({ data, req, operation }) => {
            if (operation === 'create' && !req.context.nativeFormSync && data)
              data.workflow = { status: 'new' }
            if (
              !req.context.nativeFormSync &&
              (data?.sourceKey || data?.contactRequest || data?.leasingRequest)
            )
              throw new APIError('Connected submissions use the website endpoint.', 400)
            if (data?.form && !req.context.nativeFormSync) {
              const form = await req.payload.findByID({
                collection: 'forms',
                id: typeof data.form === 'object' ? data.form.id : data.form,
                depth: 0,
                overrideAccess: true,
                req,
              })
              if (form.integration && form.integration !== 'custom')
                throw new APIError('Use the connected website form.', 400)
            }
            return data
          },
        ],
      },
    },
  }),
  searchPlugin({
    collections: ['posts'],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      admin: { hidden: true },
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
    },
  }),
]
