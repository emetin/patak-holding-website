import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { isPatakSlug, pageContent } from '@/content/patak'
import { PatakPage } from '@/components/Patak/Page'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getPatakData, mediaURL } from '@/content/getPatakData'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { serializeSections } from '@/content/cms/serialize'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = pages.docs
    ?.filter((doc) => {
      return doc.slug !== 'home'
    })
    .map(({ slug }) => {
      return { slug }
    })

  return [
    ...new Map(
      [
        ...params,
        ...Object.keys(pageContent)
          .filter((slug) => slug !== 'home')
          .map((slug) => ({ slug })),
      ].map((item) => [item.slug, item]),
    ).values(),
  ]
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home' } = await paramsPromise
  // Next.js already decodes route parameters.
  const decodedSlug = slug
  const url = '/' + decodedSlug
  const page = await queryPageBySlug({
    slug: decodedSlug,
  })

  if (isPatakSlug(decodedSlug) && (!page || page.presentation !== 'blocks')) {
    const { settings } = await getPatakData()
    if (!page && settings.fallbackContent === false) return <PayloadRedirects url={url} />
    return (
      <>
        <PageClient />
        {draft && <LivePreviewListener />}
        <PatakPage
          slug={decodedSlug}
          additionalContent={
            page?.additionalSections?.length ? (
              <RenderBlocks blocks={page.additionalSections} />
            ) : undefined
          }
          copy={
            page
              ? {
                  title: page.websiteContent?.heading || page.title,
                  description: page.websiteContent?.introduction || '',
                  sections: serializeSections(page.sections),
                  eyebrow: page.websiteContent?.eyebrow || undefined,
                  caption: page.websiteContent?.caption || undefined,
                  button: page.websiteContent?.button || undefined,
                  secondaryButton: page.websiteContent?.secondaryButton || undefined,
                  heading: page.websiteContent?.heading || undefined,
                  introduction: page.websiteContent?.introduction || undefined,
                  heroImage: mediaURL(page.websiteContent?.heroImage),
                  storyTitle: page.websiteContent?.storyTitle || undefined,
                  storyLead: page.websiteContent?.storyLead || undefined,
                  storyBody: page.websiteContent?.storyBody || undefined,
                }
              : undefined
          }
        />
      </>
    )
  }

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { hero, layout } = page

  return (
    <article id="main-content" className="pt-16 pb-24">
      <PageClient />
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderHero {...hero} />
      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home' } = await paramsPromise
  const decodedSlug = slug
  const page = await queryPageBySlug({
    slug: decodedSlug,
  })

  if (!page && isPatakSlug(decodedSlug)) {
    const content = pageContent[decodedSlug]
    const title = `${content.title} | Patak Holdings`
    const path = decodedSlug === 'home' ? '/' : `/${decodedSlug}`
    return {
      title,
      description: content.description,
      alternates: { canonical: path },
      openGraph: mergeOpenGraph({ title, description: content.description, url: path }),
    }
  }
  return generateMeta({ doc: page })
}

const queryPageBySlug = cache(async ({ slug }: { slug: string }) => {
  const { draft } = await getPatakData()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
