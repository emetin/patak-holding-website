import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
const payload = await getPayload({ config })
const checks = [
  ['users', 'email', 'qa-enrichment-'],
  ['users', 'email', 'qa-resource-'],
  ['units', 'slug', 'qa-enrichment-'],
  ['projects', 'slug', 'qa-resource-'],
  ['media', 'filename', 'qa-resource-'],
  ['leasing-requests', 'email', 'qa-enrichment-'],
] as const
let remaining = 0
for (const [collection, field, prefix] of checks) {
  const result = await payload.count({ collection, where: { [field]: { contains: prefix } } })
  console.log(`${collection} / ${prefix}: ${result.totalDocs} QA records remaining`)
  remaining += result.totalDocs
}
process.exit(remaining ? 1 : 0)
