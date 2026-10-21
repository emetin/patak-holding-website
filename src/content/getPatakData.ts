import { cache } from 'react'
import { draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { projects as fallbackProjects, type PatakProject } from '@/content/patak'
import { hasRole } from '@/access/roles'
import type { ContentSection } from '@/content/cms/sections'
import { serializeSections } from '@/content/cms/serialize'
import { mediaURL, mediaCaption } from './media'
export { mediaURL } from './media'

export const getPatakData = cache(async () => {
  const payload = await getPayload({ config })
  const settings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 1,
    overrideAccess: false,
  })
  const connectedForms = await payload.find({
    collection: 'forms',
    where: { integration: { in: ['contact', 'leasing'] } },
    depth: 0,
    limit: 2,
    overrideAccess: false,
  })
  const formPresentation = (kind: string) => {
    const form = connectedForms.docs.find((item) => item.integration === kind)
    return form
      ? { submitButtonLabel: form.submitButtonLabel, websiteContent: form.websiteContent }
      : undefined
  }
  const { isEnabled } = await draftMode()
  const auth = isEnabled ? await payload.auth({ headers: await headers() }) : null
  const draft = Boolean(auth && hasRole(auth.user, ['admin', 'editor']))
  const result = await payload.find({
    collection: 'projects',
    depth: 2,
    limit: 1000,
    pagination: false,
    sort: 'order',
    draft,
    overrideAccess: draft,
    where: draft ? undefined : { _status: { equals: 'published' } },
  })
  const projects: PatakProject[] = result.docs.map((doc) => ({
    id: doc.id,
    experience: doc.experience
      ? {
          ...doc.experience,
          image: mediaURL(doc.experience.image),
          video: mediaURL(doc.experience.video),
          brochure: mediaURL(doc.experience.brochure),
        }
      : undefined,
    content: serializeSections(doc.content) as Record<string, ContentSection>,
    slug: doc.slug,
    href: doc.slug === 'baran-townhouses' ? '/baran-townhouses' : `/projects/${doc.slug}`,
    name: doc.name,
    location: doc.location,
    address: doc.address || undefined,
    type: doc.type,
    status: doc.status,
    leasing: Boolean(doc.leasing),
    description: doc.description,
    image: mediaURL(doc.cover) || '/projects/updated-2026/baran-hero.webp',
    gallery: (doc.gallery || [])
      .map((item) => mediaURL(item.image))
      .filter((url): url is string => Boolean(url)),
    galleryCaptions: (doc.gallery || [])
      .filter((item) => Boolean(mediaURL(item.image)))
      .map((item) =>
        typeof item.image === 'object' && item.image
          ? `${mediaCaption(item.image)}${item.image.kind === 'render' ? ' · Design render' : item.image.kind === 'concept' ? ' · Concept imagery' : ' · Project photography'}`
          : '',
      ),
    featured: Boolean(doc.featured),
    heroTitle: doc.heroTitle || undefined,
    heroDescription: doc.heroDescription || undefined,
    seoTitle: doc.seoTitle || undefined,
    seoDescription: doc.seoDescription || undefined,
  }))
  const visibleProjects: PatakProject[] =
    projects.length || settings.fallbackContent === false ? projects : fallbackProjects
  const baran = projects.find((project) => project.slug === 'baran-townhouses')
  const units = baran
    ? (
        await payload.find({
          collection: 'units',
          depth: 1,
          draft,
          overrideAccess: draft,
          limit: 100,
          pagination: false,
          sort: 'code',
          where: {
            and: [
              { project: { equals: baran.id } },
              ...(draft ? [] : [{ _status: { equals: 'published' } }]),
            ],
          },
        })
      ).docs
    : []
  return {
    projects: visibleProjects,
    units,
    settings,
    contactForm: formPresentation('contact'),
    leasingForm: formPresentation('leasing'),
    draft,
    company: {
      name: settings.name,
      phone: settings.phone,
      officeLabel: settings.officeLabel,
      telephone: `tel:${settings.phone.replace(/[^+0-9]/g, '')}`,
      address: settings.address,
      map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`,
    },
    logo: mediaURL(settings.logo) || '',
  }
})
