import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { getNativeForm, syncNativeSubmission } from '../src/forms/native.ts'
const payload = await getPayload({ config })
for (const kind of ['contact', 'leasing'] as const) {
  await getNativeForm(payload, kind)
  let page = 1,
    more = true,
    count = 0
  while (more) {
    const result = await payload.find({
      collection: kind === 'contact' ? 'contact-requests' : 'leasing-requests',
      depth: 0,
      limit: 100,
      page,
      overrideAccess: true,
    })
    for (const doc of result.docs) {
      await syncNativeSubmission(payload, kind, doc)
      count++
    }
    more = result.hasNextPage
    page++
  }
  console.log(`${kind}: connected, ${count} existing records linked`)
}
await payload.destroy()
process.exit(0)
