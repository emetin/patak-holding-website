import type { Metadata } from 'next'

import { RelatedReading } from '@/components/Patak/RelatedReading'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { getPatakData } from '@/content/getPatakData'
import React, { cache } from 'react'
import { ArticleBody } from '@/components/Patak/ArticleBody'

import Link from 'next/link'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { draft } = await getPatakData()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = slug
  const url = '/posts/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  return (
    <main id="main-content" className="patak-page patak-journal-detail">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      <ArticleBody post={post} />
      {post.callToAction?.url && post.callToAction.label && (
        <section className="patak-section patak-wrap patak-article-next">
          <div>
            <p className="patak-eyebrow">Your next step</p>
            <h2>{post.callToAction.heading}</h2>
            <p>{post.callToAction.text}</p>
          </div>
          <Link className="patak-button" href={post.callToAction.url}>
            {post.callToAction.label} →
          </Link>
        </section>
      )}
      <div className="flex flex-col items-center gap-4 pt-8">
        <div className="container">
          {!post.callToAction?.url && typeof post.relatedProject === 'object' && post.relatedProject && (
            <p className="patak-wrap patak-journal-related">
              <Link
                className="patak-text-link"
                href={
                  post.relatedProject.slug === 'baran-townhouses'
                    ? '/baran-townhouses'
                    : `/projects/${post.relatedProject.slug}`
                }
              >
                Explore {post.relatedProject.name} →
              </Link>
            </p>
          )}
        </div>
      </div>
      <RelatedReading posts={(post.relatedPosts || []).filter((related): related is import('@/payload-types').Post => typeof related === 'object' && related !== null)} />
    </main>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = slug
  const post = await queryPostBySlug({ slug: decodedSlug })

  return generateMeta({ doc: post })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { draft } = await getPatakData()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
