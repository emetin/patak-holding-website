import 'dotenv/config'
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'

const baranDirectory =
  process.argv[2] || 'C:/Users/Admin/Desktop/Baran Townhouse-1-001/Baran Townhouse'
const denizliDirectory =
  process.argv[3] || 'C:/Users/Admin/Desktop/Denizli Ofis Yeni Görseller/Yeni Ofis Çekimler'
const output = 'public/projects/updated-2026'
const assets = [
  [
    'baran-hero',
    'Baran Townhouses1_slider.jpg',
    'Baran Townhouses, completed residences viewed from above',
  ],
  [
    'baran-aerial',
    'Baran Townhouses2_üst görsel.jpg',
    'Baran Townhouses, completed exterior and surrounding streets',
  ],
  [
    'baran-card',
    'Baran Townhouses3_projekartı.jpg',
    'Baran Townhouses, corner facade and landscaped entrance',
  ],
  [
    'baran-exterior',
    'Baran Townhouses4_projegalerisi1.jpg',
    'Baran Townhouses, completed street-facing exterior',
  ],
  [
    'baran-construction',
    'Baran Townhouses4_projegalerisi2.jpg',
    'Baran Townhouses during construction, archival project view',
  ],
  [
    'baran-detail',
    'Baran Townhouses11_projectdetail.jpg',
    'Baran Townhouses, exterior screen and facade detail',
  ],
  [
    'baran-planning',
    'Baran Townhouses5_1.jpg',
    'Project planning illustration with drawings and workspace',
  ],
  [
    'baran-consultation',
    'Baran Townhouses9_blogkapakları.jpg',
    'Project consultation illustration with team and drawings',
  ],
  [
    'denizli-reception',
    'Patak Modern Resepsiyon Lobisi (1).png',
    'Denizli Office & Showroom, reception and seating area',
  ],
  [
    'denizli-lobby',
    'Modern Patak Tekstil Lobi.png',
    'Denizli Office & Showroom, glazed lobby and lounge',
  ],
  [
    'denizli-boardroom',
    'Patak Modern Yönetim Kurulu Odası.png',
    'Denizli Office & Showroom, boardroom and meeting table',
  ],
  [
    'denizli-corridor',
    'Modern Karargâh Koridorunda Kusursuz Simetri.png',
    'Denizli Office & Showroom, corridor and glazed offices',
  ],
  [
    'denizli-showroom',
    'Modern Lüks Nevresim Showroomu.png',
    'Denizli Office & Showroom, bedding displays and textile collections',
  ],
  [
    'denizli-textiles',
    'Lüks Nevresim Mağazası İç Mekânı (2).png',
    'Denizli Office & Showroom, bed linen and textile display walls',
  ],
  [
    'denizli-wood-showroom',
    'Modern Ahşap Yatak Tekstili Showroomu.png',
    'Denizli Office & Showroom, timber display shelving and bedding',
  ],
  [
    'denizli-bedding',
    'Modern Yatak ve Nevresim Mağazası (1).png',
    'Denizli Office & Showroom, bedding showroom with natural light',
  ],
  [
    'denizli-bathroom',
    'Lüks Mermer Banyoda Sıcak Spa Işıltısı (2).png',
    'Denizli Office & Showroom, marble bathroom interior',
  ],
  [
    'denizli-showroom-detail',
    'Lüks Nevresim Mağazası İç Mekânı (1).png',
    'Denizli Office & Showroom, vertical view of bedding displays',
  ],
  [
    'denizli-lounge-detail',
    'Modern Ofis Lobisi ve Dinlenme Alanı.png',
    'Denizli Office & Showroom, vertical view of lobby seating',
  ],
] as const

await fs.mkdir(output, { recursive: true })
// Prepare optimized public assets before opening the database.
for (const [name, file] of assets) {
  await sharp(path.join(name.startsWith('baran') ? baranDirectory : denizliDirectory, file))
    .rotate()
    .resize({ width: 2200, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`${output}/${name}.webp`)
}
const payload = await getPayload({ config })
try {
  const context = { disableRevalidate: true }
  const projects = (await payload.find({ collection: 'projects', depth: 0, pagination: false }))
    .docs
  const pages = (await payload.find({ collection: 'pages', depth: 0, pagination: false })).docs
  const posts = (await payload.find({ collection: 'posts', depth: 0, pagination: false })).docs
  const units = (await payload.find({ collection: 'units', depth: 0, pagination: false })).docs
  await fs.mkdir('.local', { recursive: true })
  await fs.writeFile(
    `.local/project-images-before-${Date.now()}.json`,
    JSON.stringify({ projects, pages, posts, units }, null, 2),
  )
  const baran = projects.find((p) => p.slug === 'baran-townhouses')!
  const denizli = projects.find((p) => p.slug === 'denizli-office-showroom')!
  if (!baran || !denizli) throw new Error('Both project records are required.')
  const ids: Record<string, string> = {}
  for (const [name, , alt] of assets) {
    const sourceKey = `/projects/updated-2026/${name}.webp`
    const existing = (
      await payload.find({
        collection: 'media',
        depth: 0,
        limit: 1,
        where: { sourceKey: { equals: sourceKey } },
      })
    ).docs[0]
    ids[name] =
      existing?.id ||
      (
        await payload.create({
          collection: 'media',
          context,
          filePath: `${output}/${name}.webp`,
          data: {
            sourceKey,
            alt,
            kind: 'photograph',
            project: name.startsWith('baran') ? baran.id : denizli.id,
          },
        })
      ).id
  }
  const media = (await payload.find({ collection: 'media', depth: 0, pagination: false })).docs
  ids['denizli-exterior'] = media.find((item) => item.sourceKey === '/projects/denizli.webp')!.id
  const replacements = new Map<string, string>()
  const oldToNew: Record<string, string> = {
    '/projects/baran-front.webp': 'baran-hero',
    '/projects/baran-aerial.webp': 'baran-aerial',
    '/projects/baran-roof.webp': 'baran-exterior',
  }
  for (const item of media) {
    const target = item.sourceKey && oldToNew[item.sourceKey]
    if (target) replacements.set(item.id, ids[target])
  }
  function replace<T>(value: T): T {
    if (typeof value === 'string') return (replacements.get(value) || value) as T
    if (Array.isArray(value)) return value.map((v) => replace(v)) as T
    if (value && typeof value === 'object')
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, replace(v)])) as T
    return value
  }
  for (const project of [baran, denizli]) {
    const data = {
      cover: replace(project.cover),
      gallery: replace(project.gallery),
      experience: replace(project.experience),
      content: replace(project.content),
    }
    if (project.id === baran.id) {
      data.cover = ids['baran-hero']
      data.gallery = ['baran-exterior', 'baran-aerial', 'baran-card', 'baran-detail'].map(
        (name) => ({ image: ids[name] }),
      )
      data.experience = { ...data.experience, image: ids['baran-aerial'] }
    }
    if (project.id === denizli.id) {
      data.cover = project.cover
      data.gallery = [
        { image: project.cover },
        ...assets
          .filter(([name]) => name.startsWith('denizli'))
          .map(([name]) => ({ image: ids[name] })),
      ]
      data.experience = { ...data.experience, image: project.cover }
    }
    if (
      JSON.stringify(data) !==
      JSON.stringify({
        cover: project.cover,
        gallery: project.gallery,
        experience: project.experience,
        content: project.content,
      })
    ) {
      await payload.update({ collection: 'projects', id: project.id, context, data })
      console.log(`Updated project images: ${project.slug}`)
    }
  }
  for (const page of pages) {
    const data = {
      websiteContent: replace(page.websiteContent),
      sections: replace(page.sections),
      hero: replace(page.hero),
      layout: replace(page.layout),
      additionalSections: replace(page.additionalSections),
      meta: replace(page.meta),
    }
    if (page.slug === 'home') {
      const content = data.sections || {}
      const guideNames = ['baran-exterior', 'baran-planning', 'baran-consultation']
      const serviceNames = ['baran-construction', 'denizli-exterior', 'baran-exterior']
      const guideLabels = [
        'Baran Townhouses · Completed exterior',
        'Project planning illustration',
        'Project consultation illustration',
      ]
      const serviceLabels = [
        'Baran Townhouses · Construction archive',
        'Denizli Office & Showroom · Exterior',
        'Baran Townhouses · Completed exterior',
      ]
      content.homeJourney = {
        ...content.homeJourney,
        items: content.homeJourney?.items?.map((item, i) => ({
          ...item,
          image: ids[guideNames[i % 3]],
          label: guideLabels[i % 3],
        })),
      }
      content.homeServices = {
        ...content.homeServices,
        items: content.homeServices?.items?.map((item, i) => ({
          ...item,
          image: ids[serviceNames[i % 3]],
          label: serviceLabels[i % 3],
        })),
      }
      if (content.homeLeasing) content.homeLeasing.image = ids['baran-aerial']
      data.sections = content
    }
    if (page.slug === 'baran-townhouses' && data.sections?.baranGallery)
      data.sections.baranGallery.text =
        'A selection of exterior and architectural detail views supplied by Patak Holdings.'
    const changed = Object.fromEntries(
      Object.entries(data).filter(
        ([key, value]) => JSON.stringify(value) !== JSON.stringify(page[key as keyof typeof page]),
      ),
    ) as Partial<typeof data>
    if (Object.keys(changed).length) {
      await payload.update({ collection: 'pages', id: page.id, context, data: changed })
      console.log(
        `Updated image references: pages/${page.slug} (${Object.keys(changed).join(', ')})`,
      )
    }
  }
  for (const post of posts) {
    const related =
      typeof post.relatedProject === 'object' ? post.relatedProject?.id : post.relatedProject
    const data = {
      heroImage: replace(post.heroImage),
      content: replace(post.content),
      meta: replace(post.meta),
      ...(related === denizli.id
        ? { coverCaption: 'Denizli Office & Showroom · Exterior view' }
        : {}),
    }
    const changed = Object.fromEntries(
      Object.entries(data).filter(
        ([key, value]) => JSON.stringify(value) !== JSON.stringify(post[key as keyof typeof post]),
      ),
    ) as Partial<typeof data>
    if (!Object.keys(changed).length) continue
    await payload.update({
      collection: 'posts',
      id: post.id,
      context,
      data: changed,
    })
    console.log(`Updated image references: posts/${post.slug} (${Object.keys(changed).join(', ')})`)
  }
  for (const unit of units) {
    const data = { cover: replace(unit.cover), gallery: replace(unit.gallery) }
    const changed = Object.fromEntries(
      Object.entries(data).filter(
        ([key, value]) => JSON.stringify(value) !== JSON.stringify(unit[key as keyof typeof unit]),
      ),
    ) as Partial<typeof data>
    if (!Object.keys(changed).length) continue
    await payload.update({
      collection: 'units',
      id: unit.id,
      context,
      data: changed,
    })
    console.log(`Updated image references: units/${unit.slug}`)
  }
  console.log(
    `Imported ${assets.length} user-supplied images; connected projects, pages, posts and residences.`,
  )
} finally {
  await payload.destroy()
}
process.exit(0)
