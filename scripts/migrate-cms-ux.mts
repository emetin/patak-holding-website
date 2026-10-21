import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { sections, sharedContact, projectSections } from '../src/content/cms/sections.ts'
import { pageContent, navigation } from '../src/content/patak.ts'
import path from 'node:path'
import fs from 'node:fs/promises'
const payload = await getPayload({ config }),
  context = { disableRevalidate: true }
const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
const header = await payload.findGlobal({ slug: 'header', depth: 0 }),
  footer = await payload.findGlobal({ slug: 'footer', depth: 0 })
const pages = await payload.find({ collection: 'pages', depth: 0, limit: 1000, pagination: false })
await fs.mkdir('.local', { recursive: true })
const backup = `.local/cms-ux-before-${Date.now()}.json`
await fs.writeFile(backup, JSON.stringify({ header, footer, settings, pages: pages.docs }, null, 2))
const names: Record<string, string> = {
  home: 'Home',
  'who-we-are': 'About us',
  'about-us': 'About us (alternative URL)',
  'our-companies': 'Group companies',
  'our-projects': 'Projects',
  'completed-projects': 'Completed projects',
  'under-construction-projects': 'Future projects',
  'baran-townhouses': 'Baran Townhouses / Leasing',
  contactus: 'Contact',
}
const mediaIds = new Map<string, string>()
async function media(source: string) {
  if (mediaIds.has(source)) return mediaIds.get(source)!
  const match = (
    await payload.find({
      collection: 'media',
      where: { sourceKey: { equals: source } },
      limit: 1,
      depth: 0,
    })
  ).docs[0]
  const doc =
    match ||
    (await payload.create({
      collection: 'media',
      context,
      data: {
        sourceKey: source,
        kind: source.includes('living') || source.includes('kitchen') ? 'render' : 'photograph',
        alt: source.split('/').pop()!.replace('.webp', '').replaceAll('-', ' '),
      },
      filePath: path.resolve(`public${source}`),
    }))
  mediaIds.set(source, doc.id)
  return doc.id
}
const projects = (await payload.find({ collection: 'projects', depth: 0, limit: 100 })).docs
for (const project of projects) {
  if (project.cmsContentVersion === 1) continue
  const content: Record<string, unknown> = {}
  for (const [key, definition] of Object.entries(projectSections)) {
    const value = { ...definition.seed, enabled: true }
    if (key === 'overview' && project.status !== 'Completed') {
      value.title = 'An idea in development.'
      value.text =
        'This project remains in concept and prototype development. No opening date, booking availability or operating hotel is being announced.'
    }
    if (key === 'gallery' && project.status !== 'Completed') value.eyebrow = 'Concept presentation'
    if (key === 'location' && project.address) value.eyebrow = 'Project location'
    content[key] = {
      ...value,
      ...(project.content as unknown as Record<string, object> | undefined)?.[key],
    }
  }
  await payload.update({
    collection: 'projects',
    id: project.id,
    context,
    data: { content, cmsContentVersion: 1 },
  })
}
const baran = projects.find((project) => project.slug === 'baran-townhouses'),
  miami = projects.find((project) => project.slug === 'miami-warehouse-showroom'),
  denizli = projects.find((project) => project.slug === 'denizli-office-showroom')
const idOf = (value: unknown): string | undefined =>
  typeof value === 'string'
    ? value
    : value && typeof value === 'object' && 'id' in value
      ? String(value.id)
      : undefined
for (const [slug, info] of Object.entries(pageContent)) {
  const page = pages.docs.find((page) => page.slug === slug)
  if (!page || page.presentation === 'blocks') continue
  if (page.cmsContentVersion === 1) continue
  const isAbout = ['who-we-are', 'about-us'].includes(slug),
    isContact = slug === 'contactus',
    isHome = slug === 'home',
    isBaran = slug === 'baran-townhouses'
  const old = page.websiteContent || {}
  const heading =
    old.heading ||
    (isAbout
      ? settings.corporateContent?.aboutTitle || 'Built spaces.\nA wider perspective.'
      : isContact
        ? settings.corporateContent?.contactTitle || 'Your next space\nstarts with\na conversation.'
        : isHome
          ? settings.homeTitle || 'Built spaces. Real possibilities.'
          : isBaran
            ? baran?.name
            : page.title)
  const introduction =
    old.introduction ||
    (isAbout
      ? settings.corporateContent?.aboutDescription || page.meta?.description || info.description
      : isContact
        ? settings.corporateContent?.contactDescription ||
          'Talk to us about our property portfolio, construction projects or leasing at Baran Townhouses.'
        : isHome
          ? settings.homeDescription
          : isBaran
            ? 'Five boutique residences. Discover your next home.'
            : page.meta?.description || info.description)
  const heroImage =
    idOf(old.heroImage) ||
    (isAbout
      ? idOf(baran?.gallery?.[1]?.image) || idOf(baran?.cover)
      : isContact
        ? idOf(miami?.cover)
        : undefined)
  const sectionData: Record<string, unknown> = {}
  for (const [key, definition] of Object.entries(sections)) {
    if (!definition.routes.includes(slug)) continue
    const seed = structuredClone(definition.seed)
    if (seed.image) seed.image = await media(seed.image)
    const normalized: Record<string, unknown> = { ...seed, enabled: true }
    if (seed.images)
      normalized.images = await Promise.all(
        seed.images.map(async (source) => ({ image: await media(source) })),
      )
    if (key === 'homeIntro')
      Object.assign(normalized, {
        title: settings.introTitle || seed.title,
        text: settings.introBody || seed.text,
      })
    if (key === 'homeLeasing')
      normalized.image = idOf(baran?.gallery?.[1]?.image) || idOf(baran?.cover) || normalized.image
    if (key === 'founder') normalized.image = idOf(denizli?.cover) || normalized.image
    if (key === 'aboutStory')
      Object.assign(normalized, {
        title: old.storyTitle || settings.corporateContent?.storyTitle || seed.title,
        text: old.storyLead || settings.corporateContent?.storyLead || seed.text,
        detail: old.storyBody || settings.corporateContent?.storyBody || seed.detail,
      })
    const existing = (page as unknown as { sections?: Record<string, unknown> }).sections?.[key]
    const merged = { ...normalized, ...((existing as object) || {}) }
    // Payload materializes absent arrays as []. On the first migration only,
    // populate those lists from the existing site. Later empty lists are deliberate.
    for (const field of ['items', 'images']) {
      if (
        Array.isArray(normalized[field]) &&
        (!Array.isArray(merged[field]) || merged[field].length === 0)
      )
        merged[field] = normalized[field]
    }
    if (key === 'aboutStory' && merged.detail === 'First test paragraph.\n\nSecond test paragraph.')
      merged.detail = seed.detail
    sectionData[key] = merged
  }
  await payload.update({
    collection: 'pages',
    id: page.id,
    context,
    data: {
      cmsContentVersion: 1,
      title: names[slug] || page.title,
      meta: { ...page.meta, title: page.meta?.title || `${page.title} | Patak Holdings` },
      websiteContent: {
        ...old,
        heading,
        introduction,
        heroImage,
        eyebrow:
          old.eyebrow ||
          (isAbout
            ? `Patak Holdings / ${page.title}`
            : isContact
              ? 'Patak Holdings / Let’s connect'
              : undefined),
        caption:
          old.caption ||
          (isAbout
            ? 'Baran Townhouses · Miami · Completed'
            : isContact
              ? 'Our Miami portfolio / Warehouse & Showroom'
              : undefined),
        button:
          old.button ||
          (isAbout
            ? 'Discover our story'
            : isContact
              ? 'Start an inquiry'
              : isBaran
                ? 'Explore leasing'
                : undefined),
        secondaryButton: old.secondaryButton || (isContact ? 'Call our Miami team' : undefined),
      },
      sections: sectionData,
    },
  })
}
const homeLink = { link: { type: 'custom' as const, url: '/', label: 'Home' } }
const initialNav = [
  homeLink,
  ...navigation.map((item) => ({
    link: { type: 'custom' as const, url: item.href, label: item.label },
  })),
]
let nav = header.navItems?.length ? header.navItems : initialNav
if (
  !nav.some(
    (item) =>
      item.link.url === '/' ||
      (typeof item.link.reference?.value === 'object' &&
        item.link.reference.value?.slug === 'home'),
  )
)
  nav = [homeLink, ...nav]
if (header.cmsContentVersion !== 1)
  await payload.updateGlobal({
    slug: 'header',
    context,
    data: {
      cmsContentVersion: 1,
      navItems: nav,
      actionLabel: header.actionLabel ?? 'Leasing inquiries',
      actionUrl: header.actionUrl ?? '/baran-townhouses#leasing',
    },
  })
const footerNav = footer.navItems?.length
  ? [...footer.navItems]
  : navigation.map((item) => ({
      link: { type: 'custom' as const, url: item.href, label: item.label },
    }))
if (!footer.copyright) {
  for (const item of [
    { link: { type: 'custom' as const, url: '/our-companies', label: 'Group companies' } },
    { link: { type: 'custom' as const, url: '/posts', label: 'Project journal' } },
  ])
    if (!footerNav.some((row) => row.link.url === item.link.url)) footerNav.push(item)
}
if (footer.cmsContentVersion !== 1)
  await payload.updateGlobal({
    slug: 'footer',
    context,
    data: {
      cmsContentVersion: 1,
      navItems: footerNav,
      tagline: footer.tagline ?? 'Building spaces. Creating opportunities.',
      description: footer.description ?? 'Construction. Real estate. Leasing.',
      officeLabel: footer.officeLabel ?? 'Miami corporate office',
      copyright: footer.copyright ?? 'Patak Holdings. All rights reserved.',
      locations: footer.locations ?? 'Türkiye · United States',
    },
  })
if (settings.cmsContentVersion !== 1)
  await payload.updateGlobal({
    slug: 'site-settings',
    context,
    data: {
      cmsContentVersion: 1,
      logo: idOf(settings.logo) || (await media('/projects/patak-logo.webp')),
      officeLabel: settings.officeLabel ?? 'Miami corporate office',
      sharedContact: { ...sharedContact, enabled: true, ...settings.sharedContact },
    },
  })
console.log(`CMS mapping complete. Original public content backed up to ${backup}.`)
await payload.destroy()
process.exit(0)
