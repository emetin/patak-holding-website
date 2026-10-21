import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { type DataFromGlobalSlug, getPayload } from 'payload'
import { cache } from 'react'

type Global = keyof Config['globals']

async function getGlobal<T extends Global>(slug: T, depth = 0): Promise<DataFromGlobalSlug<T>> {
  const payload = await getPayload({ config: configPromise })

  const global = await payload.findGlobal({
    slug,
    depth,
  })

  return global
}

// Memoize within the render request. Navigation edits must be visible on the
// next request without serving a stale cross-request copy of either global.
const getRequestGlobal = cache(getGlobal)
export const getCachedGlobal =
  <T extends Global>(slug: T, depth = 0) =>
  () =>
    getRequestGlobal<T>(slug, depth)
