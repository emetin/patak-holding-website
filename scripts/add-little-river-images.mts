import 'dotenv/config'
import fs from 'node:fs/promises'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { sections } from '../src/content/cms/sections.ts'

const payload = await getPayload({ config })
try {
  const context = { disableRevalidate: true }
  const mediaIds: string[] = []
  for (const [index, name] of ['business-district', 'rail-corridor'].entries()) {
    const sourceKey = `little-river-commons:${name}`
    const existing = (
      await payload.find({
        collection: 'media',
        where: { sourceKey: { equals: sourceKey } },
        limit: 1,
      })
    ).docs[0]
    if (existing) {
      mediaIds.push(existing.id)
      continue
    }
    const filePath = `public/projects/little-river/${name}.webp`
    await sharp(`public/projects/little-river/${name}.jpg`)
      .resize({ width: 1800, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(filePath)
    const definition = sections[index === 0 ? 'littleRiverOverview' : 'littleRiverHighlights'].seed
    const media = await payload.create({
      collection: 'media',
      context,
      filePath,
      data: {
        sourceKey,
        kind: 'photograph',
        alt: `${definition.caption}. ${definition.secondaryButton}. CC BY-SA 3.0.`,
      },
    })
    mediaIds.push(media.id)
  }
  const pages = await payload.find({
    collection: 'pages',
    depth: 0,
    pagination: false,
    where: { slug: { in: ['home', 'about-us', 'who-we-are', 'little-river'] } },
  })
  await fs.writeFile(
    `.local/little-river-images-before-${Date.now()}.json`,
    JSON.stringify(pages.docs, null, 2),
  )
  for (const page of pages.docs) {
    const updated = { ...page.sections }
    for (const key of [
      'littleRiverFeature',
      'littleRiverOverview',
      'littleRiverHighlights',
    ] as const) {
      if (!sections[key].routes.includes(page.slug!)) continue
      const old = updated[key]
      if (old?.image) continue
      const seed = sections[key].seed
      updated[key] = {
        ...old,
        image: mediaIds[key === 'littleRiverHighlights' ? 1 : 0],
        caption: seed.caption,
        secondaryButton: seed.secondaryButton,
        secondaryUrl: seed.secondaryUrl,
      }
    }
    await payload.update({ collection: 'pages', id: page.id, context, data: { sections: updated } })
    console.log(`Connected photographs: ${page.slug}`)
  }
} finally {
  await payload.destroy()
}
process.exit(0)
