import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
const payload = await getPayload({ config })
const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
const changes: Record<string, string> = {}
if (settings.introTitle === 'Construction. Real estate. A long-term perspective.')
  changes.introTitle = 'Building Value. Creating the Future.'
if (
  settings.introBody ===
  'We develop residential and commercial spaces that bring people and businesses together. Our portfolio spans Miami, Houston and Denizli, connecting our work in the United States and Türkiye.'
)
  changes.introBody =
    'Patak Holdings is a diversified investment and development group headquartered in Miami, Florida, with business interests spanning real estate development, commercial properties, textiles, and international trade. With operations connecting the United States and Türkiye, the group focuses on creating long-term value through quality, innovation, and responsible development.'
if (Object.keys(changes).length)
  await payload.updateGlobal({
    slug: 'site-settings',
    data: changes,
    context: { disableRevalidate: true },
  })
console.log(
  'Brand introduction updated only where previous default copy was unchanged; editor customisations preserved.',
)
await payload.destroy()
process.exit(0)
