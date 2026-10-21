import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Journal } from '@/components/Patak/Journal'
import { getPatakData } from '@/content/getPatakData'
export const revalidate = 600
export default async function Page() {
  const payload = await getPayload({ config })
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    sort: '-publishedAt',
    overrideAccess: false,
  })
  return <Journal posts={posts.docs} page={posts.page || 1} totalPages={posts.totalPages} />
}
export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPatakData()
  return {
    title: settings.journalContent?.seoTitle ?? 'News & Projects | Patak Holdings',
    description:
      settings.journalContent?.seoDescription ??
      'Project stories and portfolio updates from Patak Holdings.',
    alternates: { canonical: '/posts' },
  }
}
