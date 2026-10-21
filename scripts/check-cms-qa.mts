import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
const payload = await getPayload({ config })
for (const collection of ['pages', 'posts', 'projects'] as const) {
  const result = await payload.find({
    collection,
    draft: true,
    overrideAccess: true,
    depth: 0,
    limit: 1000,
    pagination: false,
    where: { slug: { contains: 'qa-cms-' } },
  })
  console.log(collection + ': ' + result.docs.length + ' temporary records remaining')
}
for (const collection of ['categories', 'forms'] as const) {
  const result = await payload.count({ collection, where: { title: { contains: 'qa-cms-' } } })
  console.log(collection + ': ' + result.totalDocs + ' temporary records remaining')
}
console.log(
  'users: ' +
    (await payload.count({ collection: 'users', where: { email: { contains: 'qa-cms-' } } }))
      .totalDocs +
    ' temporary records remaining',
)
console.log(
  'media: ' +
    (
      await payload.count({
        collection: 'media',
        where: { alt: { equals: 'QA alt edited in panel' } },
      })
    ).totalDocs +
    ' temporary records remaining',
)
console.log(
  'units: ' +
    (await payload.count({ collection: 'units', where: { code: { contains: 'qa-cms-' } } }))
      .totalDocs +
    ' temporary records remaining',
)
console.log(
  'leasing: ' +
    (
      await payload.count({
        collection: 'leasing-requests',
        where: { name: { equals: 'Temporary leasing QA' } },
      })
    ).totalDocs +
    ' temporary records remaining',
)
console.log(
  'redirects: ' +
    (await payload.count({ collection: 'redirects', where: { from: { contains: 'qa-cms-' } } }))
      .totalDocs +
    ' temporary records remaining',
)
for (const slug of ['header', 'footer', 'site-settings'] as const) {
  const data = await payload.findGlobal({ slug, depth: 0 })
  console.log(
    slug + ': ' + (JSON.stringify(data).includes('qa-cms-') ? 'TEMPORARY VALUE FOUND' : 'restored'),
  )
}
await payload.destroy()
process.exit(0)
