import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/payload-types'
import { getPatakData, mediaURL } from '@/content/getPatakData'
import { ArrowUpRight } from 'lucide-react'
import { Pagination } from '@/components/Pagination'

export async function Journal({
  posts,
  page,
  totalPages,
}: {
  posts: Post[]
  page: number
  totalPages: number
}) {
  const { settings } = await getPatakData()
  const copy = settings.journalContent
  return (
    <main id="main-content" className="patak-page">
      <section className="patak-page-heading patak-wrap">
        <p className="patak-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          {copy?.breadcrumb ?? 'Project journal'}
        </p>
        <div className="patak-accent-heading">
          <div>
            <h1>{copy?.title ?? 'News & projects.'}</h1>
            <p>
              {copy?.description ??
                'Our spaces, their stories and the next steps in our portfolio.'}
            </p>
          </div>
        </div>
      </section>
      <section className="patak-section patak-wrap">
        <div className="patak-journal-grid">
          {posts.map((post) => {
            const image = mediaURL(post.heroImage) || mediaURL(post.meta?.image)
            return (
              <Link href={`/posts/${post.slug}`} key={post.id} className="patak-journal-card">
                {image && (
                  <div className="patak-journal-photo">
                    <Image
                      src={image}
                      alt={post.title}
                      fill
                      sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 33vw"
                    />
                  </div>
                )}
                <div className="patak-journal-copy">
                  <div className="patak-article-categories">
                    {post.categories
                      ?.filter((category) => typeof category === 'object')
                      .map(
                        (category) =>
                          typeof category === 'object' && (
                            <span key={category.id}>{category.title}</span>
                          ),
                      )}
                  </div>
                  <p className="patak-eyebrow">
                    {post.publishedAt
                      ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                          timeZone: 'UTC',
                        })
                      : 'Project journal'}
                  </p>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt || post.meta?.description}</p>
                  <span className="patak-text-link">
                    {copy?.button ?? 'Read the story'} <ArrowUpRight size={19} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
        {!posts.length && (
          <p>{copy?.emptyMessage ?? 'Project stories will appear here as they are published.'}</p>
        )}
        {totalPages > 1 && <Pagination page={page} totalPages={totalPages} />}
      </section>
    </main>
  )
}
