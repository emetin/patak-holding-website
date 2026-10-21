import type { Field } from 'payload'
export type SectionItem = {
  title?: string | null
  text?: string | null
  value?: string | null
  label?: string | null
  url?: string | null
  eyebrow?: string | null
  image?: string | null
}
export type ContentSection = {
  enabled?: boolean | null
  eyebrow?: string | null
  title?: string | null
  text?: string | null
  detail?: string | null
  button?: string | null
  url?: string | null
  secondaryButton?: string | null
  secondaryUrl?: string | null
  caption?: string | null
  image?: string | null
  items?: SectionItem[] | null
  images?: string[] | null
}
type Definition = { label: string; routes: string[]; seed: ContentSection }
const about = ['who-we-are', 'about-us']
export const sections: Record<string, Definition> = {
  littleRiverFeature: {
    label: 'Little River perspective',
    routes: ['home', ...about],
    seed: {
      eyebrow: 'Miami · Little River',
      title: 'A neighborhood in transition.\nA long-term perspective.',
      text: 'At Patak Holdings, our perspective on Little River connects real estate with the wider evolution of Miami. Housing, public space and planned transport links provide context for how we think about places over time.',
      button: 'Explore Little River',
      url: '/little-river',
      image: '',
      caption:
        'Little River District · Proposed development · Architectural rendering. Plans subject to change.',
      secondaryButton: 'Source: Swerdlow Group · Design: Arquitectonica / PlusUrbia',
      secondaryUrl: 'https://www.swerdlow.com/all-projects/little-river',
    },
  },
  littleRiverOverview: {
    label: 'Little River introduction',
    routes: ['little-river'],
    seed: {
      eyebrow: 'Place & perspective',
      title: 'Understanding the wider neighborhood.',
      text: 'Little River is part of Miami’s evolving urban landscape. For Patak Holdings, looking at the wider neighborhood means considering how places support residents, businesses and everyday connections over time.',
      detail:
        'The district redevelopment described here is led by SG Holdings, whose partners include Swerdlow Group, SJM Partners and Alben Duffie. It is presented as neighborhood context, separate from Patak Holdings’ own portfolio.',
      button: 'Explore our projects',
      url: '/our-projects',
      image: '',
      caption:
        'Little River District · Proposed development · Architectural rendering. Plans subject to change.',
      secondaryButton: 'Source: Swerdlow Group · Design: Arquitectonica / PlusUrbia',
      secondaryUrl: 'https://www.swerdlow.com/all-projects/little-river',
    },
  },
  littleRiverHighlights: {
    label: 'District transformation and transit',
    routes: ['little-river'],
    seed: {
      eyebrow: 'District developments',
      title: 'Housing, public space and connectivity.',
      image: '',
      caption:
        'Little River District · Proposed buildings and transit corridor · Architectural rendering. Not completed construction.',
      secondaryButton: 'Source: Swerdlow Group · Design: Arquitectonica / PlusUrbia',
      secondaryUrl: 'https://www.swerdlow.com/all-projects/little-river',
      items: [
        {
          title: 'A major redevelopment initiative',
          text: 'Swerdlow’s April 2025 press coverage reports County approval of an approximately $3 billion Little River District proposal. The plans combine housing, commercial uses and public space.',
        },
        {
          title: 'A planned Tri-Rail connection',
          text: 'Swerdlow identifies a developer-funded Tri-Rail station in its plans. The proposed station would add a passenger rail connection; an opening date is not confirmed here.',
        },
        {
          title: 'A broader neighborhood outlook',
          text: 'Housing, local businesses and shared amenities all shape the experience of a place. These planned changes provide context for a long-term view of Little River.',
        },
      ],
    },
  },
  littleRiverSources: {
    label: 'Little River sources and status',
    routes: ['little-river'],
    seed: {
      eyebrow: 'Further reading',
      title: 'Explore the plans at their source.',
      text: 'Source review: October 21, 2026. District plans, scope and schedules may change. County approval does not mean that all construction or transit works are complete.',
      detail:
        'The September 2024 article describes an earlier proposal. Published unit counts and floor areas differ between versions, so they are omitted here. No property appreciation or investment return is promised.',
      items: [
        {
          title: 'Swerdlow Group · Official Little River project',
          url: 'https://www.swerdlow.com/all-projects/little-river',
        },
        {
          title: 'Swerdlow Group · April 2025 approval coverage',
          url: 'https://www.swerdlow.com/news?offset=1743788279878',
        },
        {
          title: 'Florida YIMBY · September 2024 proposal background',
          url: 'https://floridayimby.com/2024/09/developer-moves-forward-with-plans-for-7500-unit-mixed-use-development-and-new-tri-rail-station-in-miamis-little-river-district.html',
        },
      ],
    },
  },
  littleRiverMap: {
    label: 'Little River area map',
    routes: ['little-river'],
    seed: {
      title: 'Little River · Neighborhood overview',
      text: 'Little River, Miami, Florida',
      caption:
        'This map shows the general neighborhood, rather than development boundaries or a confirmed station site.',
    },
  },
  baranJournal: {
    label: 'Related project articles',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'From our journal',
      title: 'Stories behind the spaces.',
      button: 'View journal',
      url: '/posts',
    },
  },
  aboutTimeline: {
    label: 'Company milestones',
    routes: about,
    seed: {
      eyebrow: 'Our story in context',
      title: 'People. Places.\nA wider perspective.',
      items: [
        {
          value: '2008',
          title: 'A move to Miami',
          text: 'Ramazan Patak moved from Türkiye to Miami, connecting the group’s story with the United States.',
        },
        {
          value: '2013',
          title: 'Globaltex Fine Linens',
          text: 'Globaltex Fine Linens was founded, becoming part of the wider textile-business context behind the property portfolio.',
        },
        {
          value: 'Today',
          title: 'Distinct places, connected purposes',
          text: 'Our portfolio brings together completed residential and commercial projects in Miami, Houston and Denizli, alongside a future hospitality concept.',
        },
      ],
    },
  },
  aboutApproach: {
    label: 'How we present our work',
    routes: about,
    seed: {
      eyebrow: 'Our approach',
      title: 'Clarity at every step.',
      items: [
        {
          title: 'A clear project status',
          text: 'Completed developments and future concepts are identified separately, so visitors understand what each presentation represents.',
        },
        {
          title: 'Information in context',
          text: 'Project photography, design imagery and residence details have different roles. We connect them without treating a render as a completion photograph.',
        },
        {
          title: 'A direct conversation',
          text: 'Questions are linked to the relevant project or residence so our team can discuss the information that matters to you.',
        },
      ],
    },
  },
  aboutJournal: {
    label: 'Company and project stories',
    routes: about,
    seed: { eyebrow: 'Explore our work', title: 'The stories behind our portfolio.' },
  },
  homeJourney: {
    label: 'Leasing process',
    routes: ['home'],
    seed: {
      eyebrow: 'From discovery to a conversation',
      title: 'Find your place.\nWe’ll guide the next step.',
      text: 'Explore Baran Townhouses and speak with our team about your requirements.',
      button: 'Explore Baran Townhouses',
      url: '/baran-townhouses',
      items: [
        {
          title: 'Discover the project',
          image: '',
          label: 'Baran Townhouses · Completed exterior',
          text: 'See the completed development, project photography and residence information.',
        },
        {
          title: 'Share your preferences',
          image: '',
          label: 'Project planning illustration',
          text: 'Tell us which home interests you, your preferred move-in date and how to reach you.',
        },
        {
          title: 'Plan the next step',
          image: '',
          label: 'Project consultation illustration',
          text: 'Our team will confirm current availability, discuss lease terms and arrange a viewing when appropriate.',
        },
      ],
    },
  },
  homeJournal: {
    label: 'Latest project stories',
    routes: ['home'],
    seed: {
      eyebrow: 'The latest from Patak',
      title: 'Projects. Progress. Perspective.',
      text: 'Explore the stories behind our completed developments and future concepts.',
    },
  },
  homeQuestions: {
    label: 'Visitor questions',
    routes: ['home'],
    seed: {
      eyebrow: 'Good to know',
      title: 'A clearer picture.\nBefore we speak.',
      items: [
        {
          title: 'What does Patak Holdings focus on?',
          text: 'Our website presents construction and real estate projects, completed commercial properties and residential leasing inquiries for Baran Townhouses.',
        },
        {
          title: 'How do I ask about a residence?',
          text: 'Explore Baran Townhouses and send a leasing inquiry. Where individual residence details are published, you can select the home that interests you. Our team confirms availability and terms directly.',
        },
        {
          title: 'Is Lavender Dome Hotel open for bookings?',
          text: 'No. Lavender Dome Hotel is a concept project. No operating hotel, opening date or booking availability is being announced.',
        },
      ],
    },
  },
  homeIntro: {
    label: 'Company introduction',
    routes: ['home'],
    seed: {
      eyebrow: 'Patak Holdings',
      title: 'Construction. Real estate. A long-term perspective.',
      text: 'We develop residential and commercial spaces that bring people and businesses together. Our portfolio spans Miami, Houston and Denizli, connecting our work in the United States and Türkiye.',
      detail:
        'Discover our completed properties, explore the Baran Townhouses residences and follow our future project concepts.',
      button: 'Explore our projects',
      url: '/our-projects',
    },
  },
  homePortfolio: {
    label: 'Project showcase',
    routes: ['home'],
    seed: { eyebrow: 'Our project portfolio' },
  },
  homeLeasing: {
    label: 'Baran leasing feature',
    routes: ['home'],
    seed: {
      eyebrow: 'Completed / Miami / Leasing inquiries',
      title: 'Five residences.\nOne distinct address.',
      text: 'Explore Baran Townhouses: a completed collection of five boutique homes, each with three bedrooms, two bathrooms and two car spaces.',
      image: '/projects/updated-2026/baran-aerial.webp',
      button: 'Explore Baran Townhouses',
      url: '/baran-townhouses',
      items: [
        { value: '3', label: 'Bedrooms' },
        { value: '2', label: 'Bathrooms' },
        { value: '2', label: 'Car spaces' },
      ],
    },
  },
  homeServices: {
    label: 'Business areas',
    routes: ['home'],
    seed: {
      eyebrow: 'Our focus',
      title: 'From development to everyday use.',
      items: [
        {
          title: 'Construction projects',
          image: '',
          label: 'Baran Townhouses · Construction archive',
          text: 'Explore the architecture and purpose of our completed developments.',
          url: '/completed-projects',
        },
        {
          title: 'Real estate',
          image: '',
          label: 'Denizli Office & Showroom · Exterior',
          text: 'Residential and commercial spaces in our international portfolio.',
          url: '/our-projects',
        },
        {
          title: 'Residential leasing',
          image: '',
          label: 'Baran Townhouses · Completed exterior',
          text: 'Discover Baran Townhouses and connect with the team about leasing.',
          url: '/baran-townhouses',
        },
      ],
    },
  },
  aboutStory: {
    label: 'Company story',
    routes: about,
    seed: {
      eyebrow: 'Our perspective',
      title: 'Spaces that bring\npeople and business\ntogether.',
      text: 'Our portfolio connects places to live with places to work, present products and support everyday business.',
      detail:
        'Patak Holdings brings together construction, real estate and a wider group of textile businesses. Our property portfolio spans Miami, Houston and Denizli, with residential and commercial projects in the United States and Türkiye.\n\nCompleted developments include Baran Townhouses, warehouse and showroom facilities in Miami and Houston, and the Denizli Office & Showroom. Lavender Dome Hotel remains a concept and prototype project within our future portfolio.',
      button: 'Explore our portfolio',
      url: '/our-projects',
    },
  },
  aboutFacts: {
    label: 'Company facts and figures',
    routes: about,
    seed: {
      text: 'Completed projects in our portfolio',
      items: [
        { value: '03', label: 'Miami · Houston · Denizli' },
        { value: '02', label: 'United States · Türkiye' },
      ],
    },
  },
  aboutFocus: {
    label: 'Business areas',
    routes: about,
    seed: {
      eyebrow: 'What we do',
      title: 'One portfolio.\nDifferent possibilities.',
      items: [
        {
          title: 'Construction & development',
          text: 'Explore completed projects through their architecture, photography and purpose, alongside clearly identified future concepts.',
          url: '/completed-projects',
        },
        {
          title: 'Commercial real estate',
          text: 'Warehouse, office and showroom properties connecting distribution, product presentation and business operations.',
          url: '/our-projects',
        },
        {
          title: 'Residential leasing',
          text: 'Five completed Baran Townhouses residences in Miami. Speak with our team about availability, lease terms and viewing arrangements.',
          url: '/baran-townhouses#leasing',
        },
      ],
    },
  },
  founder: {
    label: 'Founder and company roots',
    routes: about,
    seed: {
      eyebrow: 'Our roots / Founder & CEO',
      title: 'Ramazan Patak',
      text: 'Born in Ceyhan, Türkiye, Ramazan Patak moved to Miami in 2008 and founded Globaltex Fine Linens in 2013. He is also the founder and CEO of Patak Tekstil.',
      detail:
        'The group’s textile roots connect its business activities across Türkiye and the United States, providing the background to a wider real estate portfolio.',
      image: '/projects/denizli.webp',
      caption: 'Denizli Office & Showroom · Completed',
      button: 'Meet our group companies',
      url: '/our-companies',
      items: [
        { value: '2008', label: 'A move to Miami' },
        { value: '2013', label: 'Globaltex Fine Linens founded' },
      ],
    },
  },
  aboutPortfolio: {
    label: 'Project showcase',
    routes: about,
    seed: { eyebrow: 'See our work', title: 'The portfolio behind our story.' },
  },
  contactChannels: {
    label: 'Phone and office information',
    routes: ['contactus'],
    seed: {
      eyebrow: 'Direct contact',
      title: 'Speak with\nour team.',
      text: 'For project information, commercial property inquiries and residential leasing.',
      detail: 'Please contact our team before visiting to arrange your meeting.',
      button: 'Open directions',
      secondaryButton: 'Find us\nin Miami.',
    },
  },
  contactInquiry: {
    label: 'Contact inquiry introduction',
    routes: ['contactus'],
    seed: {
      eyebrow: 'Projects / Partnerships / Property',
      title: 'Let’s start with your plans.',
      text: 'Tell us what interests you. We’ll direct your inquiry to the right person in our team.',
      button: 'Looking to rent a home?',
      url: '/baran-townhouses#leasing',
      items: [
        { text: 'Share your inquiry' },
        { text: 'Our team reviews your message' },
        { text: 'We discuss the next step' },
      ],
    },
  },
  contactRouting: {
    label: 'Leasing and project links',
    routes: ['contactus'],
    seed: {
      eyebrow: 'How can we help?',
      items: [
        {
          eyebrow: '01 / Residential leasing',
          title: 'Looking for\nyour next home?',
          text: 'Use our Baran Townhouses inquiry form to share your move-in preferences and request current leasing information.',
          label: 'Send a leasing inquiry',
          url: '/baran-townhouses#leasing',
        },
        {
          eyebrow: '02 / Projects & real estate',
          title: 'Explore a project.\nStart a discussion.',
          text: 'Browse our completed properties and future concepts, then contact the team about the project that interests you.',
          label: 'View the portfolio',
          url: '/our-projects',
        },
      ],
    },
  },
  contactFAQ: {
    label: 'Frequently asked questions',
    routes: ['contactus'],
    seed: {
      eyebrow: 'Before you get in touch',
      title: 'A few useful\ndetails.',
      items: [
        {
          title: 'How do I inquire about Baran Townhouses?',
          text: 'Complete the leasing inquiry form with your contact details and preferences. Our team will follow up about availability, terms and viewing arrangements. You can also call the Miami office.',
        },
        {
          title: 'Does an inquiry reserve a residence?',
          text: 'An inquiry does not reserve a residence or confirm a viewing. Availability, pricing and lease terms are confirmed individually by our team.',
        },
        {
          title: 'Can I arrange a property viewing?',
          text: 'Contact the team to discuss the property and a suitable time. Viewing arrangements are confirmed directly; this website does not automatically book appointments.',
        },
        {
          title: 'Is Lavender Dome Hotel open for bookings?',
          text: 'Lavender Dome Hotel remains in concept and prototype development. It is not an operating hotel and is not accepting bookings.',
        },
      ],
    },
  },
  contactEnding: {
    label: 'Closing contact message',
    routes: ['contactus'],
    seed: { eyebrow: 'Miami · Houston · Denizli', title: 'Let’s discuss\nwhat comes next.' },
  },
  companies: {
    label: 'Group companies',
    routes: ['our-companies'],
    seed: {
      eyebrow: 'The wider group',
      title: 'Our textile businesses.',
      button: 'Visit company website',
      items: [
        {
          title: 'Globaltex Fine Linens',
          eyebrow: 'Hospitality & residential textiles',
          url: 'https://globaltexusa.com',
          text: 'Founded in 2013, Globaltex Fine Linens brings Turkish textile craftsmanship to hotels, spas and private residences. Its collections connect the comfort of quality linens with the practical demands of hospitality.',
        },
        {
          title: 'Patak Textile',
          eyebrow: 'Denizli, Türkiye',
          url: 'https://www.pataktextile.com',
          text: 'Rooted in Denizli’s textile tradition, Patak Textile combines manufacturing expertise with modern production methods. Customized textiles support hospitality and residential clients across domestic and international markets.',
        },
      ],
    },
  },
  baranFacts: {
    label: 'Residence facts and figures',
    routes: ['baran-townhouses'],
    seed: {
      items: [
        { value: '5', label: 'Boutique residences' },
        { value: '3', label: 'Bedrooms per home' },
        { value: '2', label: 'Bathrooms per home' },
        { value: '2', label: 'Car spaces per home' },
      ],
    },
  },
  baranOverview: {
    label: 'Project overview',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Completed residential development',
      title: 'Made for everyday living.',
      text: 'Two bathrooms and two car spaces per residence support the practical needs of daily life. Discover the project through exterior photography and the original design imagery below.',
    },
  },
  baranGallery: {
    label: 'Completed project gallery',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Project gallery',
      title: 'Take a closer look.',
      text: 'Completed exterior photography from Patak Holdings’ official project page.',
    },
  },
  baranDesign: {
    label: 'Interior design imagery',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Design imagery',
      title: 'Inside the original vision.',
      text: 'Interior design renders from the original project presentation; these are not completion photographs.',
      images: ['/projects/baran-living.webp', '/projects/baran-kitchen.webp'],
    },
  },
  baranUnits: {
    label: 'Residences',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Residences',
      title: 'Explore the homes.',
      secondaryButton: 'Speak with our leasing team',
      detail: 'Let’s match your preferences\nwith the current options.',
      text: 'Individual residence information is published as it is confirmed. Tell us your requirements and preferred timing; our team will discuss current availability directly.',
      button: 'Share your preferences',
      url: '#leasing-inquiry',
    },
  },
  baranLeasing: {
    label: 'Leasing introduction',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Baran Townhouses / Leasing',
      title: 'Your next home starts here.',
      text: 'Our team can help with current availability, lease terms, floor plans and viewing arrangements. Pricing and available residences are confirmed directly by the team.',
      button: 'Ask about leasing',
      secondaryButton: 'Contact our Miami office',
      secondaryUrl: '/contactus',
    },
  },
  baranLocation: {
    label: 'Location section',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Project area',
      title: 'Explore the location.',
      text: 'Miami area overview. Contact our team for the exact residence address and viewing directions.',
    },
  },
  baranInquiry: {
    label: 'Leasing inquiry introduction',
    routes: ['baran-townhouses'],
    seed: {
      eyebrow: 'Leasing inquiry',
      title: 'Tell us what you’re looking for.',
      text: 'Send your preferences and our team will follow up. Availability and lease terms are confirmed individually.',
      button: 'Prefer to talk?',
      items: [
        { text: 'Share your preferences' },
        { text: 'Discuss available residences' },
        { text: 'Arrange a viewing with our team' },
      ],
    },
  },
}
export const sharedContact: ContentSection = {
  eyebrow: 'Your next step',
  title: 'Let’s talk about\nyour next space.',
  text: 'Project inquiries, real estate partnerships and Baran Townhouses leasing. Connect with our Miami team.',
  button: 'Send an inquiry',
  url: '/contactus#contact-inquiry',
  secondaryButton: 'Project information & partnerships',
  detail: 'Speak with our team',
  caption: 'Miami corporate office · View map',
}
export const projectSections: Record<string, { label: string; seed: ContentSection }> = {
  journal: {
    label: 'Related project articles',
    seed: {
      eyebrow: 'From our journal',
      title: 'Stories behind the spaces.',
      button: 'View journal',
      url: '/posts',
    },
  },
  overview: {
    label: 'Project overview',
    seed: { eyebrow: 'Project overview', title: 'A completed part of our portfolio.', text: '' },
  },
  gallery: {
    label: 'Gallery headings',
    seed: { eyebrow: 'Project photography', title: 'Explore the project.' },
  },
  location: {
    label: 'Location headings',
    seed: {
      eyebrow: 'Project area',
      title: 'A closer connection to the place.',
      text: 'City overview. Contact our team for the exact project address and visit arrangements.',
    },
  },
  related: {
    label: 'Related projects section',
    seed: { eyebrow: 'More to discover', title: 'Explore our portfolio.' },
  },
}
const labels: Record<string, string> = {
  eyebrow: 'Eyebrow label',
  title: 'Heading',
  text: 'Description',
  detail: 'Additional text',
  button: 'Button label',
  url: 'Button URL',
  secondaryButton: 'Secondary heading / link label',
  secondaryUrl: 'Secondary link URL',
  caption: 'Image caption / location label',
  image: 'Image',
  items: 'Items',
  images: 'Media',
  value: 'Number / value',
  label: 'Label / link text',
}
export const sectionFields = (seed: ContentSection): Field[] => [
  { name: 'enabled', label: 'Show this section', type: 'checkbox', defaultValue: true },
  ...Object.entries(seed)
    .filter(([name]) => name !== 'enabled')
    .map(([name, value]): Field => {
      if (name === 'image')
        return { name, type: 'upload', relationTo: 'media', label: labels[name] }
      if (name === 'images')
        return {
          name,
          type: 'array',
          label: labels[name],
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
          admin: {
            initCollapsed: true,
            components: { RowLabel: '@/components/SectionRowLabel#SectionRowLabel' },
          },
        }
      if (name === 'items')
        return {
          name,
          type: 'array',
          label: labels[name],
          fields: Object.keys((value as SectionItem[])[0] || {}).map(
            (key) =>
              ({
                name: key,
                type: key === 'image' ? 'upload' : 'textarea',
                ...(key === 'image' ? { relationTo: 'media' as const } : {}),
                label: labels[key] || key,
              }) as Field,
          ),
          admin: {
            initCollapsed: true,
            components: { RowLabel: '@/components/SectionRowLabel#SectionRowLabel' },
          },
        }
      return {
        name,
        type: 'textarea',
        label: labels[name] || name,
        admin: {
          description: name === 'title' ? 'Line breaks are preserved on the website.' : undefined,
        },
      }
    }),
]
export const pageSectionFields: Field[] = Object.entries(sections).map(([name, definition]) => ({
  type: 'collapsible',
  label: definition.label,
  admin: { initCollapsed: true, condition: (data) => definition.routes.includes(data.slug) },
  fields: [{ name, type: 'group', label: false, fields: sectionFields(definition.seed) }],
}))
export const getSection = (
  copy: { sections?: Record<string, ContentSection> | null } | undefined,
  key: string,
): ContentSection => copy?.sections?.[key] || { enabled: false }
