import 'dotenv/config'
import fs from 'node:fs/promises'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'

const payload = await getPayload({ config })
try {
  const posts = (await payload.find({ collection: 'posts', pagination: false, depth: 0 })).docs
  const media = (await payload.find({ collection: 'media', pagination: false, depth: 0 })).docs
  await fs.writeFile(
    `.local/journal-images-before-${Date.now()}.json`,
    JSON.stringify(posts, null, 2),
  )
  const assignments: Record<string, string> = {
    'inside-baran-townhouses': '/projects/updated-2026/baran-exterior.webp',
    'leasing-at-baran-what-to-expect': '/projects/updated-2026/baran-card.webp',
    'denizli-office-showroom-project-story': '/projects/updated-2026/denizli-showroom.webp',
  }
  for (const post of posts) {
    const source = assignments[post.slug || '']
    if (!source) continue
    const image = media.find((item) => item.sourceKey === source)
    if (!image) throw new Error(`Missing image: ${source}`)
    await payload.update({
      collection: 'posts',
      id: post.id,
      context: { disableRevalidate: true },
      data: { heroImage: image.id, meta: { ...post.meta, image: image.id } },
    })
    console.log(`${post.slug}: ${image.filename}`)
  }
} finally {
  await payload.destroy()
}
process.exit(0)
