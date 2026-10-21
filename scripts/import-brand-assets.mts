import 'dotenv/config'
import fs from 'node:fs/promises'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'

const assets = [
  { key: 'logo', source: 'C:/Users/Admin/Desktop/Baran Townhouse-1-001/Baran Townhouse/patakholding_logo.png', file: 'patak-official-logo', alt: 'Patak Holdings', width: 1000 },
  { key: 'favicon', source: 'C:/Users/Admin/Downloads/patakholdinglogo.png', file: 'patak-official-icon', alt: 'Patak Holdings globe icon', width: 96 },
] as const
await fs.mkdir('public/brand', { recursive: true })
for (const asset of assets) {
  await sharp(asset.source).resize({ width: asset.width }).png().toFile(`public/brand/${asset.file}.png`)
}
const payload = await getPayload({ config })
try {
  const context = { disableRevalidate: true }
  const previous = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  await fs.writeFile(`.local/brand-settings-before-${Date.now()}.json`, JSON.stringify({ logo: previous.logo, favicon: previous.favicon }))
  const selected: Record<string, string> = {}
  for (const asset of assets) {
    const sourceKey = `brand:${asset.file}`
    const existing = await payload.find({ collection: 'media', where: { sourceKey: { equals: sourceKey } }, limit: 1 })
    const media = existing.docs[0] || await payload.create({ collection: 'media', context, filePath: `public/brand/${asset.file}.png`, data: { sourceKey, kind: 'brand', alt: asset.alt } })
    selected[asset.key] = media.id
  }
  await payload.updateGlobal({ slug: 'site-settings', context, data: selected })
  console.log('Company logo and favicon updated.')
} finally {
  await payload.destroy()
}
process.exit(0)
