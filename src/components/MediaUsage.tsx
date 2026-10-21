import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { hasRole } from '@/access/roles'
import Link from 'next/link'

function references(value: unknown, id: string): boolean {
  if (value === id) return true
  if (Array.isArray(value)) return value.some((item) => references(item, id))
  return Boolean(
    value &&
    typeof value === 'object' &&
    Object.entries(value).some(([key, item]) => key !== 'id' && references(item, id)),
  )
}
export default async function MediaUsage({ id, data }: { id?: string; data?: { id?: string } }) {
  const mediaId = id || data?.id
  if (!mediaId) return <p>Save this file to inspect its content references.</p>
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!hasRole(user, ['admin', 'editor'])) return null
  const links = new Map<string, string>()
  for (const collection of ['pages', 'projects', 'posts', 'units'] as const) {
    for (const draft of [false, true]) {
      let page = 1
      while (true) {
        const result = await payload.find({
          collection,
          user,
          overrideAccess: false,
          depth: 0,
          draft,
          limit: 100,
          page,
        })
        for (const doc of result.docs)
          if (references(doc, mediaId)) {
            const label =
              ('title' in doc && doc.title) ||
              ('name' in doc && doc.name) ||
              ('slug' in doc && doc.slug) ||
              doc.id
            links.set(`/admin/collections/${collection}/${doc.id}`, `${collection}: ${label}`)
          }
        if (!result.hasNextPage) break
        page++
      }
    }
  }
  for (const slug of ['site-settings', 'header', 'footer'] as const) {
    const doc = await payload.findGlobal({ slug, user, overrideAccess: false, depth: 0 })
    if (references(doc, mediaId)) links.set(`/admin/globals/${slug}`, slug)
  }
  return (
    <details style={{ marginBlock: 20 }}>
      <summary>Used in website content ({links.size})</summary>
      {links.size ? (
        <ul>
          {[...links].map(([href, label]) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          No current content reference found. Historical revisions or developer-managed assets may
          still reference this file.
        </p>
      )}
      <p>
        Checks published and latest draft records. Referenced-file deletion protection remains
        active.
      </p>
    </details>
  )
}
