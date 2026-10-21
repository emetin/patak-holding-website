import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/payload-types'
import { mediaURL } from '@/content/getPatakData'
import { readingMinutes } from '@/components/Patak/ArticleBody'
export function PostHero({ post }: { post: Post }) {
  const image = mediaURL(post.heroImage) || mediaURL(post.meta?.image)
  return (
    <>
      <section className="patak-page-heading patak-wrap">
        <Link className="patak-text-link" href="/posts">
          ← Project journal
        </Link>
        <div className="patak-accent-heading">
          <div>
            <p className="patak-eyebrow">
              {post.publishedAt && (
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                    timeZone: 'UTC',
                  })}
                </time>
              )}{' '}
              · {readingMinutes(post.content)} min read
            </p>
            <h1>{post.title}</h1>
            <p>{post.excerpt || post.meta?.description}</p>
            {post.byline && <p className="patak-article-byline">By {post.byline}</p>}
          </div>
        </div>
      </section>
      {image && (
        <figure className="patak-journal-cover patak-wrap">
          <Image src={image} alt={post.title} width={1600} height={1000} sizes="100vw" preload />
          {post.coverCaption && <figcaption>{post.coverCaption}</figcaption>}
        </figure>
      )}
    </>
  )
}
