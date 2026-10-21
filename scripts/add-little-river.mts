import 'dotenv/config'
import fs from 'node:fs/promises'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { pageContent } from '../src/content/patak.ts'
import { sections } from '../src/content/cms/sections.ts'

const payload = await getPayload({ config })
try {
  const pages = await payload.find({
    collection: 'pages',
    depth: 0,
    pagination: false,
    where: { slug: { in: ['home', 'who-we-are', 'about-us', 'little-river'] } },
  })
  await fs.mkdir('.local', { recursive: true })
  await fs.writeFile(
    `.local/little-river-before-${Date.now()}.json`,
    JSON.stringify(pages.docs, null, 2),
  )
  const context = { disableRevalidate: true }
  const existing = pages.docs.find((page) => page.slug === 'little-river')
  if (!existing) {
    const copy = pageContent['little-river']
    await payload.create({
      collection: 'pages',
      context,
      data: {
        title: 'Little River',
        slug: 'little-river',
        presentation: 'patak',
        _status: 'published',
        websiteContent: { heading: copy.title, introduction: copy.description },
        meta: { title: `${copy.title} | Patak Holdings`, description: copy.description },
        sections: Object.fromEntries(
          Object.entries(sections)
            .filter(([, definition]) => definition.routes.includes('little-river'))
            .map(([key, definition]) => [key, { enabled: true, ...definition.seed }]),
        ),
      },
    })
    console.log('Created Little River page.')
  }
  for (const page of pages.docs) {
    const additions = Object.fromEntries(
      Object.entries(sections)
        .filter(
          ([key, definition]) =>
            key.startsWith('littleRiver') &&
            definition.routes.includes(page.slug!) &&
            !page.sections?.[key as keyof typeof page.sections]?.title &&
            page.sections?.[key as keyof typeof page.sections]?.enabled !== false,
        )
        .map(([key, definition]) => [key, { enabled: true, ...definition.seed }]),
    )
    if (!Object.keys(additions).length) continue
    await payload.update({
      collection: 'pages',
      id: page.id,
      context,
      data: { sections: { ...page.sections, ...additions } },
    })
    console.log(`Added Little River sections: ${page.slug}`)
  }
} finally {
  await payload.destroy()
}
process.exit(0)
