import type { Field } from 'payload'

export const experienceField: Field = {
  name: 'experience',
  label: 'Project story and resources',
  type: 'group',
  admin: {
    description:
      'Optional sections appear only when content is supplied. Add verified information; do not use estimates as confirmed facts.',
  },
  fields: [
    {
      name: 'visibility',
      label: 'Show project modules',
      type: 'group',
      fields: ['story', 'facts', 'highlights', 'resources', 'location', 'faq'].map((name) => ({
        name,
        type: 'checkbox' as const,
        defaultValue: true,
      })),
    },
    { name: 'storyEyebrow', type: 'text', defaultValue: 'The project / A closer look' },
    { name: 'locationEyebrow', type: 'text', defaultValue: 'Location & connections' },
    { name: 'faqEyebrow', type: 'text', defaultValue: 'Before you inquire' },
    { name: 'brochureLabel', type: 'text', defaultValue: 'Project brochure · PDF' },
    {
      name: 'highlightsHeading',
      label: 'Highlights heading',
      type: 'text',
      defaultValue: 'Project highlights',
    },
    {
      name: 'resourcesHeading',
      label: 'Film / brochure heading',
      type: 'textarea',
      defaultValue: 'See the spaces.\nKeep the details.',
    },
    {
      name: 'faqHeading',
      label: 'Questions heading',
      type: 'textarea',
      defaultValue: 'Your questions.\nClear answers.',
    },
    {
      type: 'collapsible',
      label: 'Story and approach',
      admin: { initCollapsed: true },
      fields: [
        { name: 'heading', label: 'Story heading', type: 'text' },
        { name: 'introduction', label: 'Opening statement', type: 'textarea' },
        {
          name: 'story',
          label: 'Project story',
          type: 'textarea',
          admin: { description: 'Separate paragraphs with a blank line.' },
        },
        {
          name: 'image',
          label: 'Story photograph',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
        },
        { name: 'approachHeading', label: 'Approach heading', type: 'text' },
        { name: 'approach', label: 'Design / operational approach', type: 'textarea' },
      ],
    },
    {
      name: 'facts',
      label: 'Verified facts',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    {
      name: 'highlights',
      label: 'Project highlights',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    {
      type: 'collapsible',
      label: 'Film and brochure',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'video',
          label: 'Project film (MP4 / WebM)',
          admin: {
            description:
              'Upload an optimized clip within the current 15 MB file limit. Larger films require a separate streaming workflow.',
          },
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'video/' } },
        },
        { name: 'videoCaption', type: 'text' },
        {
          name: 'brochure',
          label: 'Project brochure (PDF)',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { equals: 'application/pdf' } },
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Location guide',
      admin: { initCollapsed: true },
      fields: [
        { name: 'locationHeading', type: 'text' },
        { name: 'locationText', type: 'textarea' },
        {
          name: 'places',
          label: 'Verified places and connections',
          type: 'array',
          fields: [
            { name: 'name', type: 'text', required: true },
            { name: 'description', type: 'textarea', required: true },
          ],
        },
      ],
    },
    {
      name: 'faq',
      label: 'Project questions and answers',
      type: 'array',
      admin: { initCollapsed: true },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

export type Experience = {
  visibility?: {
    story?: boolean | null
    facts?: boolean | null
    highlights?: boolean | null
    resources?: boolean | null
    location?: boolean | null
    faq?: boolean | null
  } | null
  storyEyebrow?: string | null
  locationEyebrow?: string | null
  faqEyebrow?: string | null
  brochureLabel?: string | null
  highlightsHeading?: string | null
  resourcesHeading?: string | null
  faqHeading?: string | null
  heading?: string | null
  introduction?: string | null
  story?: string | null
  image?: string
  approachHeading?: string | null
  approach?: string | null
  facts?: { label: string; value: string }[] | null
  highlights?: { title: string; text: string }[] | null
  video?: string
  videoCaption?: string | null
  brochure?: string
  locationHeading?: string | null
  locationText?: string | null
  places?: { name: string; description: string }[] | null
  faq?: { question: string; answer: string }[] | null
}
