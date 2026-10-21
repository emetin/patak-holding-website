import type { Post } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { mediaURL } from '@/content/getPatakData'

export function RelatedReading({ posts }: { posts: Post[] }) {
  if (!posts.length) return null
  return <section className="patak-section patak-wrap"><p className="patak-eyebrow">Continue exploring</p><h2>More from our journal.</h2><div className="patak-related-reading-grid">{posts.map(post => {
    const image = mediaURL(post.heroImage) || mediaURL(post.meta?.image)
    return <Link className="patak-related-reading-card" href={`/posts/${post.slug}`} key={post.id}>{image && <div className="patak-related-reading-image"><Image src={image} alt={post.title} fill sizes="(max-width:700px) 100vw, 33vw" /></div>}<div><h3>{post.title}</h3><p>{post.excerpt || post.meta?.description}</p><span className="patak-text-link">Read story <ArrowUpRight size={18} /></span></div></Link>
  })}</div></section>
}
