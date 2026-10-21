import type { Payload } from 'payload'
import { createHash } from 'node:crypto'
// Isolate local browser fixtures without touching application records or non-local databases.
export async function resetLocalRequestLimits(payload: Payload) {
  if (
    process.env.VERCEL ||
    !/^mongodb:\/\/127\.0\.0\.1:27018\//.test(process.env.DATABASE_URL || '')
  )
    throw new Error('Rate-limit fixtures require the local MongoDB test instance.')
  const window = Math.floor(Date.now() / 900000)
  for (const address of ['local-development', 'contact:local-development']) {
    const key = createHash('sha256')
      .update(process.env.PAYLOAD_SECRET + ':' + address)
      .digest('hex')
    await payload.delete({
      collection: 'request-limits',
      where: { key: { like: `${key}:${window}:` } },
      overrideAccess: true,
    })
  }
}
