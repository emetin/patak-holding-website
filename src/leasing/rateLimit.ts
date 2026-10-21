import type { Payload } from 'payload'
import { createHash } from 'node:crypto'

export async function consumeRequestSlot(payload: Payload, address: string) {
  const secret = process.env.PAYLOAD_SECRET
  if (!secret) throw new Error('Missing server configuration')
  const key = createHash('sha256')
    .update(secret + ':' + address)
    .digest('hex')
  const window = Math.floor(Date.now() / 900000)
  for (let slot = 0; slot < 5; slot++) {
    try {
      await payload.create({
        collection: 'request-limits',
        overrideAccess: true,
        data: {
          key: `${key}:${window}:${slot}`,
          expiresAt: new Date((window + 2) * 900000).toISOString(),
        },
      })
      return true
    } catch (error) {
      // Only uniqueness conflicts consume a slot; database outages must not be treated as throttling.
      const existing = await payload.find({
        collection: 'request-limits',
        overrideAccess: true,
        where: { key: { equals: `${key}:${window}:${slot}` } },
        limit: 1,
      })
      if (!existing.docs.length) throw error
    }
  }
  return false
}
