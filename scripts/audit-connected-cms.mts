import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
const payload = await getPayload({ config })
for (const collection of ['users', 'contact-requests', 'leasing-requests'] as const) {
  const result = await payload.count({
    collection,
    where: { email: { contains: 'qa-connected-' } },
  })
  console.log(`${collection}: ${result.totalDocs} connected-CMS QA fixtures remaining`)
}
const posts = await payload.count({
  collection: 'posts',
  where: { slug: { contains: 'qa-connected-' } },
})
console.log(`posts: ${posts.totalDocs} connected-CMS QA fixtures remaining`)
const page = (
  await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'contactus' } },
    limit: 1,
    depth: 0,
  })
).docs[0]
console.log(
  `contact page temporary heading: ${Boolean(page?.websiteContent?.heading?.includes('qa-connected-'))}`,
)
const forms = await payload.find({
  collection: 'forms',
  where: { integration: { in: ['contact', 'leasing'] } },
  limit: 5,
  depth: 0,
})
console.log(
  `connected forms: ${forms.totalDocs}; QA button labels remaining: ${forms.docs.filter((form) => form.submitButtonLabel?.includes(' QA')).length}`,
)
console.log(
  `connected answers currently stored: ${(await payload.find({ collection: 'form-submissions', where: { sourceKey: { exists: true } }, limit: 100, depth: 0 })).totalDocs}`,
)
await payload.destroy()
process.exit(0)
