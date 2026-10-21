import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'
import { pageContent, projects as fallbackProjects } from '@/content/patak'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()

    const defaultSitemap = [
      {
        loc: `${SITE_URL}/search`,
        lastmod: dateFallback,
      },
      {
        loc: `${SITE_URL}/posts`,
        lastmod: dateFallback,
      },
    ]

    const sitemap = results.docs
      ? results.docs
          .filter((page) => Boolean(page?.slug))
          .map((page) => {
            return {
              loc: page?.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page?.slug}`,
              lastmod: page.updatedAt || dateFallback,
            }
          })
      : []

    const settings = await payload.findGlobal({ slug: 'site-settings', overrideAccess: false })
    const publishedProjects = await payload.find({
      collection: 'projects',
      overrideAccess: false,
      depth: 0,
      limit: 1000,
      pagination: false,
    })
    const residences = await payload.find({
      collection: 'units',
      overrideAccess: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: { _status: { equals: 'published' } },
    })
    const projectIds = new Set(publishedProjects.docs.map((project) => project.id))
    const residenceSitemap = residences.docs
      .filter(
        (unit) =>
          unit.slug &&
          projectIds.has(typeof unit.project === 'object' ? unit.project.id : unit.project),
      )
      .map((unit) => ({ loc: `${SITE_URL}/residences/${unit.slug}`, lastmod: unit.updatedAt }))
    const brandedSitemap = (settings.fallbackContent === false ? [] : Object.keys(pageContent)).map(
      (slug) => ({
        loc: slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${slug}`,
      }),
    )
    const projectSitemap = (
      publishedProjects.docs.length || settings.fallbackContent === false
        ? publishedProjects.docs
        : fallbackProjects
    )
      .filter((project) => project.slug !== 'baran-townhouses')
      .map((project) => ({ loc: `${SITE_URL}/projects/${project.slug}` }))
    return [
      ...new Map(
        [
          ...defaultSitemap,
          ...brandedSitemap,
          ...projectSitemap,
          ...residenceSitemap,
          ...sitemap,
        ].map((entry) => [entry.loc, entry]),
      ).values(),
    ]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}
