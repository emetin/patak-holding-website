import { APIError, type CollectionBeforeDeleteHook } from 'payload'
const references = (value: unknown, id: string): boolean => {
  if (value === id) return true
  if (Array.isArray(value)) return value.some((item) => references(item, id))
  if (value && typeof value === 'object')
    return Object.entries(value).some(([key, item]) => key !== 'id' && references(item, id))
  return false
}
// Check both published and latest draft documents before removing public assets.
export const protectReferencedMedia: CollectionBeforeDeleteHook = async ({ id, req }) => {
  for (const collection of ['projects', 'units', 'pages', 'posts'] as const) {
    for (const draft of [false, true]) {
      let page = 1
      while (true) {
        const records = await req.payload.find({
          collection,
          overrideAccess: true,
          depth: 0,
          draft,
          limit: 100,
          page,
          req,
        })
        if (records.docs.some((doc) => references(doc, String(id))))
          throw new APIError(
            `This file is used in ${collection}. Remove its references before deleting it.`,
            409,
          )
        if (!records.hasNextPage) break
        page++
      }
    }
  }
  for (const slug of ['site-settings', 'header', 'footer'] as const) {
    const settings = await req.payload.findGlobal({ slug, overrideAccess: true, depth: 0, req })
    if (references(settings, String(id)))
      throw new APIError(
        `This file is used in ${slug}. Remove its references before deleting it.`,
        409,
      )
  }
}
