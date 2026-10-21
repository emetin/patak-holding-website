import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import fs from 'node:fs/promises'

// Translate only the page names created by the previous admin setup.
// Custom names, page content, SEO, URLs and publication status are preserved.
const names: Record<string, string> = {
  'Ana Sayfa': 'Home',
  Hakkımızda: 'About us',
  'Hakkımızda (alternatif adres)': 'About us (alternative URL)',
  'Grup Şirketleri': 'Group companies',
  Projeler: 'Projects',
  'Tamamlanan Projeler': 'Completed projects',
  'Gelecek Projeler': 'Future projects',
  'Baran Townhouses / Kiralama': 'Baran Townhouses / Leasing',
  İletişim: 'Contact',
}
const payload = await getPayload({ config })
const pages = await payload.find({ collection: 'pages', depth: 0, pagination: false })
const changes = pages.docs.filter((page) => names[page.title])
await fs.mkdir('.local', { recursive: true })
if (changes.length)
  await fs.writeFile(
    `.local/admin-language-before-${Date.now()}.json`,
    JSON.stringify(changes, null, 2),
  )
for (const page of changes) {
  await payload.update({
    collection: 'pages',
    id: page.id,
    context: { disableRevalidate: true },
    data: { title: names[page.title] },
  })
}
console.log(`English page names applied: ${changes.length}`)
process.exit(0)
