import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Journal } from '@/components/Patak/Journal'
import { notFound, redirect } from 'next/navigation'
export const revalidate = 600
type Args = { params: Promise<{ pageNumber: string }> }
export default async function Page({ params }: Args) {
  const { pageNumber } = await params
  if (!/^[1-9]\d*$/.test(pageNumber)) notFound()
  const page = Number(pageNumber)
  if (!Number.isSafeInteger(page)) notFound()
  if (page === 1) redirect('/posts')
  const payload = await getPayload({ config })
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    page,
    sort: '-publishedAt',
    overrideAccess: false,
  })
  if (page > posts.totalPages) notFound()
  return <Journal posts={posts.docs} page={page} totalPages={posts.totalPages} />
}
export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { pageNumber } = await params
  return {
    title: `News & Projects — Page ${pageNumber} | Patak Holdings`,
    alternates: { canonical: `/posts/page/${pageNumber}` },
  }
}
