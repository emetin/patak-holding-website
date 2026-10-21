import { getPayload } from 'payload'
import config from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { mediaURL } from '@/content/getPatakData'
import type { ContentSection } from '@/content/cms/sections'

export async function ProjectJournal({
  projectId,
  content,
}: {
  projectId?: string
  content?: ContentSection
}) {
  if (content?.enabled === false) return null
  const payload = await getPayload({ config })
  const posts = await payload.find({
    collection: 'posts',
    overrideAccess: false,
    depth: 1,
    limit: 3,
    sort: '-publishedAt',
    where: {
      and: [
        { _status: { equals: 'published' } },
        ...(projectId ? [{ relatedProject: { equals: projectId } }] : []),
      ],
    },
  })
  if (!posts.docs.length) return null
  return (
    <section className="patak-section patak-wrap">
      <div className="patak-news-heading">
        <div>
          <p className="patak-eyebrow">{content?.eyebrow ?? 'From our journal'}</p>
          <h2>{content?.title ?? 'Stories behind the spaces.'}</h2>
          {content?.text && <p>{content.text}</p>}
        </div>
        <Link className="patak-text-link" href={content?.url ?? '/posts'}>
          {content?.button ?? 'View journal'} <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="patak-news-grid">
        {posts.docs.map((post) => {
          const image = mediaURL(post.heroImage)
          return (
            <Link href={`/posts/${post.slug}`} key={post.id} className="patak-news-card">
              {image && (
                <div className="patak-news-image">
                  <Image src={image} alt={post.title} fill sizes="(max-width:700px) 100vw, 40vw" />
                </div>
              )}
              <div>
                <p className="patak-eyebrow">
                  {post.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        timeZone: 'UTC',
                      })
                    : 'Project journal'}
                </p>
                <h3>{post.title}</h3>
                {post.excerpt && <p>{post.excerpt}</p>}
                <span className="patak-text-link">
                  Read story <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
