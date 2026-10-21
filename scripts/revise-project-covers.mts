import 'dotenv/config'
import fs from 'node:fs/promises'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'

const payload = await getPayload({ config })
try {
  const context = { disableRevalidate: true }
  const media = (await payload.find({ collection: 'media', depth: 0, pagination: false })).docs
  const id = (source: string) => {
    const found = media.find((m) => m.sourceKey === source)
    if (!found) throw new Error(`Missing media: ${source}`)
    return found.id
  }
  const baranWide = id('/projects/updated-2026/baran-hero.webp')
  const baranAerial = id('/projects/updated-2026/baran-aerial.webp')
  const denizliExterior = id('/projects/denizli.webp')
  const denizliReception = id('/projects/updated-2026/denizli-reception.webp')
  const projects = (
    await payload.find({
      collection: 'projects',
      depth: 0,
      pagination: false,
      where: { slug: { in: ['baran-townhouses', 'denizli-office-showroom'] } },
    })
  ).docs
  const pages = (await payload.find({ collection: 'pages', depth: 0, pagination: false })).docs
  const posts = (
    await payload.find({
      collection: 'posts',
      depth: 0,
      pagination: false,
      where: { relatedProject: { in: projects.map((p) => p.id) } },
    })
  ).docs
  await fs.writeFile(
    `.local/project-covers-before-${Date.now()}.json`,
    JSON.stringify({ projects, pages, posts }, null, 2),
  )
  for (const project of projects) {
    const isBaran = project.slug === 'baran-townhouses'
    await payload.update({
      collection: 'projects',
      id: project.id,
      context,
      data: {
        cover: isBaran ? baranWide : denizliExterior,
        experience: { ...project.experience, image: isBaran ? baranAerial : denizliExterior },
        ...(!isBaran
          ? {
              gallery: [
                { image: denizliExterior },
                ...(project.gallery || []).filter((item) => item.image !== denizliExterior),
              ],
            }
          : {}),
      },
    })
    console.log(`Exterior cover and story image: ${project.slug}`)
  }
  function replace<T>(value: T): T {
    if (value === denizliReception) return denizliExterior as T
    if (Array.isArray(value)) return value.map(replace) as T
    if (value && typeof value === 'object')
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replace(v)])) as T
    return value
  }
  for (const page of pages) {
    const sections = replace(page.sections)
    if (page.slug === 'home' && sections?.homeServices?.items) {
      sections.homeServices.items = sections.homeServices.items.map((item) =>
        item.label === 'Denizli Office & Showroom · Interior'
          ? { ...item, label: 'Denizli Office & Showroom · Exterior' }
          : item,
      )
    }
    const proposed = {
      sections,
      websiteContent: replace(page.websiteContent),
      meta: replace(page.meta),
    }
    const data = Object.fromEntries(
      Object.entries(proposed).filter(
        ([key, value]) => JSON.stringify(value) !== JSON.stringify(page[key as keyof typeof page]),
      ),
    ) as Partial<typeof proposed>
    if (!Object.keys(data).length) continue
    await payload.update({ collection: 'pages', id: page.id, context, data })
    console.log(`Updated cover references: pages/${page.slug}`)
  }
  for (const post of posts) {
    const project = projects.find((p) => p.id === post.relatedProject)
    if (project?.slug !== 'denizli-office-showroom') continue
    await payload.update({
      collection: 'posts',
      id: post.id,
      context,
      data: {
        heroImage: denizliExterior,
        meta: replace(post.meta),
        coverCaption: 'Denizli Office & Showroom · Exterior view',
      },
    })
    console.log(`Exterior article cover: ${post.slug}`)
  }
} finally {
  await payload.destroy()
}
process.exit(0)
