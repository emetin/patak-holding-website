import type { GlobalConfig } from 'payload'
import { contentEditors } from '@/access/roles'
import { revalidatePath } from 'next/cache'
import { sectionFields, sharedContact } from '@/content/cms/sections'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Company settings',
  admin: {
    group: 'Website management',
    description: 'Logo, phone and address are shared across the website. Edit page text in Pages.',
  },
  access: { read: () => true, update: contentEditors },
  fields: [
    {
      name: 'searchContent',
      label: 'Search page',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', defaultValue: 'Search' },
        { name: 'placeholder', type: 'text', defaultValue: 'Search' },
        { name: 'emptyMessage', type: 'text', defaultValue: 'No results found.' },
        { name: 'seoTitle', type: 'text', defaultValue: 'Search | Patak Holdings' },
      ],
    },
    {
      name: 'managementGuide',
      type: 'ui',
      admin: { components: { Field: '@/components/ContentManagementGuide' } },
    },
    {
      name: 'socialImage',
      label: 'Default social sharing image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image/' } },
    },
    {
      name: 'favicon',
      label: 'Browser icon',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image/' } },
      admin: {
        description:
          'Select a small square brand image. The bundled SVG is used when no file is selected.',
      },
    },
    {
      name: 'journalContent',
      label: 'Journal archive page',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', defaultValue: 'News & projects.' },
        {
          name: 'description',
          type: 'textarea',
          defaultValue: 'Our spaces, their stories and the next steps in our portfolio.',
        },
        { name: 'breadcrumb', type: 'text', defaultValue: 'Project journal' },
        { name: 'button', type: 'text', defaultValue: 'Read the story' },
        {
          name: 'emptyMessage',
          type: 'textarea',
          defaultValue: 'Project stories will appear here as they are published.',
        },
        { name: 'seoTitle', type: 'text', defaultValue: 'News & Projects | Patak Holdings' },
        {
          name: 'seoDescription',
          type: 'textarea',
          defaultValue: 'Project stories and portfolio updates from Patak Holdings.',
        },
      ],
    },
    {
      name: 'perspectivesContent',
      label: 'Homepage perspectives section',
      type: 'group',
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: true },
        { name: 'eyebrow', type: 'text', defaultValue: 'In their words' },
        { name: 'title', type: 'text', defaultValue: 'Relationships behind the work.' },
      ],
    },
    {
      name: 'testimonials',
      label: 'Approved client / partner perspectives',
      type: 'array',
      admin: {
        initCollapsed: true,
        description:
          'Add genuine, approved quotes only. This section stays hidden until entries are supplied.',
      },
      fields: [
        { name: 'quote', type: 'textarea', required: true },
        { name: 'name', label: 'Person name', type: 'text', required: true },
        { name: 'role', label: 'Role / company', type: 'text' },
      ],
    },
    { name: 'cmsContentVersion', type: 'number', admin: { hidden: true } },
    {
      name: 'name',
      label: 'Company name',
      type: 'text',
      defaultValue: 'Patak Holdings',
      required: true,
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'text',
      defaultValue: '+1 (305) 751 2343',
      required: true,
    },
    {
      name: 'address',
      label: 'Office address',
      type: 'text',
      defaultValue: '7110 NE 4th Ct, Miami, FL 33138, United States',
      required: true,
    },
    { name: 'logo', label: 'Company logo', required: true, type: 'upload', relationTo: 'media' },
    { name: 'officeLabel', label: 'Office label', type: 'text', required: true },
    {
      name: 'fallbackContent',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        hidden: true,
        description:
          'Disable after importing CMS content. Unpublished CMS projects will then never reappear from sample data.',
      },
    },
    {
      name: 'homeTitle',
      type: 'text',
      admin: { hidden: true },
      defaultValue: 'Built spaces. Real possibilities.',
    },
    {
      name: 'homeDescription',
      admin: { hidden: true },
      type: 'textarea',
      defaultValue:
        'Completed residential and commercial projects, and a look at what we are developing next.',
    },
    {
      name: 'introTitle',
      admin: { hidden: true },
      type: 'text',
      defaultValue: 'Construction. Real estate. A long-term perspective.',
    },
    {
      name: 'introBody',
      admin: { hidden: true },
      type: 'textarea',
      defaultValue:
        'We develop residential and commercial spaces that bring people and businesses together. Our portfolio spans Miami, Houston and Denizli, connecting our work in the United States and Türkiye.',
    },
    {
      name: 'socialLinks',
      admin: { hidden: true },
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'corporateContent',
      type: 'group',
      label: 'About & contact page content',
      admin: {
        hidden: true,
        description:
          'Leave a field empty to use the existing approved page copy. Line breaks in hero titles are preserved.',
      },
      fields: [
        { name: 'aboutTitle', type: 'textarea', label: 'About page hero title' },
        { name: 'aboutDescription', type: 'textarea', label: 'About page introduction' },
        { name: 'storyTitle', type: 'textarea', label: 'Company story heading' },
        { name: 'storyLead', type: 'textarea', label: 'Company story lead paragraph' },
        {
          name: 'storyBody',
          type: 'textarea',
          label: 'Company story text',
          admin: { description: 'Separate paragraphs with an empty line.' },
        },
        { name: 'contactTitle', type: 'textarea', label: 'Contact page hero title' },
        { name: 'contactDescription', type: 'textarea', label: 'Contact page introduction' },
      ],
    },
    {
      name: 'sharedContact',
      label: 'Shared contact section at the end of pages',
      type: 'group',
      fields: sectionFields(sharedContact),
    },
  ],
  hooks: {
    afterChange: [
      ({ req }) => {
        if (!req.context.disableRevalidate) revalidatePath('/', 'layout')
      },
    ],
  },
}
