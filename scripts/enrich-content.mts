import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { sections } from '../src/content/cms/sections.ts'
import fs from 'node:fs/promises'

const payload = await getPayload({ config })
const context = { disableRevalidate: true }
const projects = await payload.find({ collection: 'projects', depth: 0, pagination: false })
const pages = await payload.find({ collection: 'pages', depth: 0, pagination: false })
await fs.mkdir('.local', { recursive: true })
await fs.writeFile(
  `.local/enrichment-before-${Date.now()}.json`,
  JSON.stringify({ projects: projects.docs, pages: pages.docs }, null, 2),
)
const stories: Record<
  string,
  {
    heading: string
    introduction: string
    story: string
    approachHeading: string
    approach: string
    highlights: { title: string; text: string }[]
  }
> = {
  'baran-townhouses': {
    heading: 'Five homes. A more personal scale.',
    introduction:
      'A completed collection of five boutique townhouses in Miami, ready to explore through a conversation with our leasing team.',
    story:
      'Baran Townhouses brings a residential focus to the Patak Holdings portfolio. The development comprises five homes, each with three bedrooms, two bathrooms and two car spaces.\n\nThe project is completed. Our team handles current leasing inquiries individually, helping prospective residents understand available options, lease terms and viewing arrangements. Project completion does not mean every home is currently available.',
    approachHeading: 'See the completed project and the original vision.',
    approach:
      'Explore the exterior project photography alongside separately labeled interior design imagery. Interior renders illustrate the original presentation and should not be read as photographs of a particular available residence.',
    highlights: [
      {
        title: 'A boutique collection',
        text: 'Five residences form one completed residential development.',
      },
      {
        title: 'Room for everyday life',
        text: 'Each home includes three bedrooms, two bathrooms and two car spaces.',
      },
      {
        title: 'A direct leasing conversation',
        text: 'Share your preferences with the team to confirm current availability and arrange the next step.',
      },
    ],
  },
  'miami-warehouse-showroom': {
    heading: 'Where products and people connect.',
    introduction:
      'A completed commercial project bringing warehouse operations and textile presentation together in Miami.',
    story:
      'The Miami Warehouse & Showroom connects product presentation with the practical requirements of distribution. It forms part of Patak Holdings’ completed commercial portfolio and its wider relationship with the hospitality textile sector.\n\nThe project combines warehouse and showroom functions in one setting, supporting collection discovery and business conversations alongside logistics activities.',
    approachHeading: 'Two functions. One connected setting.',
    approach:
      'The warehouse and showroom roles are presented as complementary uses. Contact the team for project information or to discuss a visit; published project information is not an offer of available commercial space.',
    highlights: [
      {
        title: 'Commercial property',
        text: 'A completed warehouse and showroom project within the Patak portfolio.',
      },
      {
        title: 'Textile presentation',
        text: 'A setting for presenting collections and connecting with hospitality buyers.',
      },
    ],
  },
  'houston-warehouse-showroom': {
    heading: 'A commercial presence in Houston.',
    introduction:
      'A completed warehouse and showroom connecting distribution operations with client product consultations.',
    story:
      'The Houston Warehouse & Showroom extends the group’s commercial property presence into Texas. Its combined warehouse and showroom functions support distribution and product consultation in the Southern United States.\n\nAlongside Miami and Denizli, Houston illustrates the different operational roles within Patak Holdings’ completed portfolio.',
    approachHeading: 'Connecting operations with presentation.',
    approach:
      'The project brings distribution activity and client-facing textile presentation into one setting. Further operational or visit information is available directly from the team.',
    highlights: [
      {
        title: 'Completed in Houston',
        text: 'A commercial project within the group’s United States portfolio.',
      },
      {
        title: 'Warehouse & showroom',
        text: 'Distribution and product consultation functions share a single setting.',
      },
    ],
  },
  'denizli-office-showroom': {
    heading: 'A workplace connected to our roots.',
    introduction:
      'The completed Denizli Office & Showroom connects office activity, product presentation and the group’s textile background.',
    story:
      'Denizli is an important part of the group’s connection between Türkiye and the United States. The completed Office & Showroom provides a workplace for management, product development and production coordination.\n\nThe project sits alongside the group’s warehouse and showroom facilities in Miami and Houston, giving each location a distinct role within the wider portfolio.',
    approachHeading: 'A place to work and present.',
    approach:
      'Office and showroom functions bring business coordination and product presentation together. The completed status is confirmed by the business; further technical project details can be supplied by the team.',
    highlights: [
      {
        title: 'Completed project',
        text: 'Denizli Office & Showroom forms part of the completed portfolio.',
      },
      {
        title: 'A connection to textiles',
        text: 'Management, development and coordination connect the workplace to the group’s textile background.',
      },
    ],
  },
  'lavender-dome-hotel': {
    heading: 'A hospitality idea taking shape.',
    introduction:
      'Lavender Dome Hotel explores dome architecture and a connection with nature as a future hospitality concept.',
    story:
      'Lavender Dome Hotel is presented as a concept project within Patak Holdings’ future portfolio. The imagery communicates an architectural direction and a potential guest experience, rather than an operating property.\n\nThe project is in concept development. No opening date, confirmed accommodation inventory or booking availability is announced.',
    approachHeading: 'Explore the direction, not a booking offer.',
    approach:
      'Dome architecture and a relationship with the natural setting guide the concept presentation. Images are illustrative and the project may evolve as development progresses.',
    highlights: [
      {
        title: 'Hospitality concept',
        text: 'A future project direction, distinct from the group’s completed properties.',
      },
      {
        title: 'Architectural exploration',
        text: 'Dome forms and a connection with nature are explored through concept imagery.',
      },
    ],
  },
}
for (const project of projects.docs) {
  const story = stories[project.slug]
  if (!story || project.enrichmentVersion === 1) continue
  const concept = project.status !== 'Completed'
  const experience = project.experience?.heading
    ? project.experience
    : {
        ...story,
        image: project.cover,
        facts:
          project.slug === 'baran-townhouses'
            ? [
                { label: 'Residences', value: '5' },
                { label: 'Bedrooms per home', value: '3' },
                { label: 'Bathrooms per home', value: '2' },
                { label: 'Parking spaces per home', value: '2' },
              ]
            : [
                { label: 'Project status', value: concept ? 'Concept' : 'Completed' },
                { label: 'Project category', value: project.type },
              ],
        locationHeading: concept ? null : `Connected to ${project.location.split(',')[0]}.`,
        locationText: concept
          ? null
          : `This project forms part of our ${project.location} portfolio. Contact our team for confirmed visit arrangements and any location-specific information you need.`,
        faq: concept
          ? [
              {
                question: 'Can I book a stay?',
                answer:
                  'No. This is a concept project, not an operating hotel. No reservations or opening date are being offered.',
              },
              {
                question: 'Are the images completion photographs?',
                answer:
                  'The images illustrate the concept direction and do not represent a completed hotel.',
              },
            ]
          : [
              {
                question: 'Is this project completed?',
                answer: 'Yes. This project is part of the completed Patak Holdings portfolio.',
              },
              {
                question: project.leasing
                  ? 'Does an inquiry reserve a home?'
                  : 'Can I arrange a visit?',
                answer: project.leasing
                  ? 'No. The team must confirm current availability, lease terms and viewing arrangements individually.'
                  : 'Contact the team before visiting. Project presentation does not indicate that space is currently available for lease.',
              },
            ],
      }
  await payload.update({
    collection: 'projects',
    id: project.id,
    context,
    data: { experience, enrichmentVersion: 1 },
  })
}
for (const page of pages.docs) {
  if (page.enrichmentVersion === 1 || !['home', 'who-we-are', 'about-us'].includes(page.slug || ''))
    continue
  const additions = Object.fromEntries(
    ['homeJourney', 'homeJournal', 'homeQuestions', 'aboutJournal']
      .filter((key) => sections[key].routes.includes(page.slug!))
      .map((key) => [key, { ...sections[key].seed, enabled: true }]),
  )
  await payload.update({
    collection: 'pages',
    id: page.id,
    context,
    data: { sections: { ...page.sections, ...additions }, enrichmentVersion: 1 },
  })
}
console.log(
  'Project stories and home/about discovery sections enriched. No residences, prices, quotes or availability were invented.',
)
process.exit(0)
