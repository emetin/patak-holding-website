import 'dotenv/config'
import fs from 'node:fs/promises'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
const payload = await getPayload({ config })
try {
  const labels: Record<string, string> = {
    'our projects': 'Our Projects',
    'about us': 'About Us',
    contact: 'Contact Us',
    'contact us': 'Contact Us',
    'group companies': 'Group Companies',
    'project journal': 'Project Journal',
  }
  for (const slug of ['header', 'footer'] as const) {
    const doc = await payload.findGlobal({ slug, depth: 0 })
    await fs.writeFile(`.local/${slug}-navigation-before-${Date.now()}.json`, JSON.stringify(doc))
    const navItems = doc.navItems?.map((item) => ({
      ...item,
      link: { ...item.link, label: labels[item.link.label.toLowerCase()] || item.link.label },
    }))
    await payload.updateGlobal({
      slug,
      data: { navItems, ...(slug === 'header' ? { actionLabel: 'Leasing Inquiries' } : {}) },
      context: { disableRevalidate: true },
    })
  }
  console.log('Header and footer navigation labels updated.')
} finally {
  await payload.destroy()
}
process.exit(0)
