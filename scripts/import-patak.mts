import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { projects, pageContent } from '../src/content/patak.ts'
import path from 'node:path'

const payload = await getPayload({ config })
const context = { disableRevalidate: true }
const mediaCache = new Map<string, string>()
async function importMedia(
  source: string,
  alt: string,
  kind: 'photograph' | 'concept' | 'render' | 'brand' = 'photograph',
) {
  if (mediaCache.has(source)) return mediaCache.get(source)!
  const existing = await payload.find({
    collection: 'media',
    where: { sourceKey: { equals: source } },
    limit: 1,
    depth: 0,
  })
  const id =
    existing.docs[0]?.id ||
    (
      await payload.create({
        collection: 'media',
        data: { alt, kind, sourceKey: source },
        filePath: path.resolve('public' + source),
        context,
      })
    ).id
  mediaCache.set(source, id)
  return id
}
for (const [index, project] of projects.entries()) {
  if (
    (
      await payload.find({
        collection: 'projects',
        where: { slug: { equals: project.slug } },
        limit: 1,
        depth: 0,
      })
    ).docs.length
  )
    continue
  const cover = await importMedia(
    project.image,
    project.name,
    project.status === 'Completed' ? 'photograph' : 'concept',
  )
  const gallery = []
  for (const source of project.gallery)
    gallery.push({
      image: await importMedia(
        source,
        project.name,
        project.status === 'Completed' ? 'photograph' : 'concept',
      ),
    })
  const heroTitles: Record<string, string> = {
    'baran-townhouses': 'Baran Townhouses.\nA place to call home.',
    'denizli-office-showroom': 'Built for business.\nDesigned to connect.',
  }
  await payload.create({
    collection: 'projects',
    data: {
      name: project.name,
      slug: project.slug,
      location: project.location,
      type: project.type as 'Residential',
      status: project.status as 'Completed',
      leasing: project.leasing,
      description: project.description,
      cover,
      gallery,
      order: index,
      featured: Boolean(heroTitles[project.slug]),
      heroTitle: heroTitles[project.slug],
      _status: 'published',
    },
    context,
  })
}
for (const [slug, content] of Object.entries(pageContent)) {
  if (
    (
      await payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
      })
    ).docs.length
  )
    continue
  await payload.create({
    collection: 'pages',
    data: {
      title: content.title,
      slug,
      presentation: 'patak',
      hero: { type: 'none' },
      layout: [],
      meta: { title: content.title, description: content.description },
      _status: 'published',
    },
    context,
  })
}
const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
if (!settings.logo)
  await payload.updateGlobal({
    slug: 'site-settings',
    data: { logo: await importMedia('/projects/patak-logo.webp', 'Patak Holdings', 'brand') },
    context,
  })
await payload.updateGlobal({ slug: 'site-settings', data: { fallbackContent: false }, context })
const stories = [
  {
    slug: 'baran-townhouses-leasing',
    title: 'Baran Townhouses: five residences, one distinct address',
    project: 'baran-townhouses',
    text: [
      'Baran Townhouses is a completed collection of five boutique residences in Miami. Each home has three bedrooms, two bathrooms and two car spaces.',
      'The project gallery presents completed exterior photography. The interior design images are labelled as renders from the original presentation.',
      'Send a leasing inquiry to discuss current availability, lease terms and viewing arrangements. Prices and available residences are confirmed by the team. A request does not reserve a home.',
    ],
  },
  {
    slug: 'denizli-office-showroom-completed',
    title: 'Denizli Office & Showroom: a completed part of our portfolio',
    project: 'denizli-office-showroom',
    text: [
      'The Denizli Office & Showroom is a completed Patak Holdings project in Türkiye. It forms part of our commercial property portfolio alongside facilities in Miami and Houston.',
      'Explore the project photography and overview to learn about the space. Contact the team for project and business inquiries.',
    ],
  },
  {
    slug: 'lavender-dome-hotel-concept',
    title: 'Lavender Dome Hotel: exploring a hospitality concept',
    project: 'lavender-dome-hotel',
    text: [
      'Lavender Dome Hotel remains in concept and prototype development. It is presented as a future project idea within the Patak Holdings portfolio.',
      'The imagery communicates the project concept. It does not represent an operating hotel, a completed development or a property accepting bookings. No opening date has been announced.',
    ],
  },
]
for (const story of stories) {
  if (
    (await payload.find({ collection: 'posts', where: { slug: { equals: story.slug } }, limit: 1 }))
      .docs.length
  )
    continue
  const project = (
    await payload.find({
      collection: 'projects',
      where: { slug: { equals: story.project } },
      depth: 0,
      limit: 1,
    })
  ).docs[0]
  if (!project) continue
  const content = {
    root: {
      type: 'root',
      version: 1,
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      children: story.text.map((text) => ({
        type: 'paragraph',
        version: 1,
        direction: 'ltr',
        format: '',
        indent: 0,
        children: [
          { type: 'text', version: 1, text, detail: 0, format: 0, mode: 'normal', style: '' },
        ],
      })),
    },
  }
  await payload.create({
    collection: 'posts',
    context,
    data: {
      title: story.title,
      slug: story.slug,
      excerpt: story.text[0],
      heroImage: typeof project.cover === 'string' ? project.cover : project.cover.id,
      relatedProject: project.id,
      content,
      meta: {
        title: `${story.title} | Patak Holdings`,
        description: story.text[0],
        image: typeof project.cover === 'string' ? project.cover : project.cover.id,
      },
      _status: 'published',
    },
  })
}
console.log(
  'Existing records preserved. Projects, corporate pages and project stories imported. Set verified residence codes and availability in the CMS; no fictional availability was created.',
)
await payload.destroy()
