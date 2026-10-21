import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { editorialArticles } from '../src/content/editorial.ts'

const payload = await getPayload({ config })
let failures = 0
for (const article of editorialArticles) {
  const result = await payload.count({ collection: 'posts', where: { and: [
    { slug: { equals: article.slug } }, { _status: { equals: 'published' } },
  ] } })
  console.log(`${article.slug}: ${result.totalDocs} published record`)
  if (result.totalDocs !== 1) failures++
}
const checks = [
  ['users', 'email', 'qa-editorial-'],
  ['units', 'slug', 'qa-editorial-'],
  ['leasing-requests', 'email', 'qa-editorial-'],
  ['contact-requests', 'email', 'qa-contact-delivery@'],
  ['contact-requests', 'email', 'qa-contact-preview@'],
] as const
for (const [collection, field, prefix] of checks) {
  const result = await payload.count({ collection, where: { [field]: { contains: prefix } } })
  console.log(`${collection} / ${prefix}: ${result.totalDocs} QA records remaining`)
  failures += result.totalDocs
}
process.exit(failures ? 1 : 0)
