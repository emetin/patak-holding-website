import { getPayload } from 'payload'
import config from '../../src/payload.config.js'
import { randomUUID } from 'node:crypto'
export const testUser = {
  email: `qa-admin-${randomUUID()}@example.invalid`,
  password: randomUUID(),
}
let fixtureId: string | undefined
export async function seedTestUser() {
  const payload = await getPayload({ config })
  const fixture = await payload.create({
    collection: 'users',
    data: { ...testUser, role: 'admin', name: 'Automated QA' },
  })
  fixtureId = fixture.id
}
export async function cleanupTestUser() {
  if (!fixtureId) return
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'users', id: fixtureId })
  fixtureId = undefined
}
