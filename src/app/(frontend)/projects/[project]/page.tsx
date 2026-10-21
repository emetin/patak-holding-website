import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPatakData } from '@/content/getPatakData'
import { ProjectDetail } from '@/components/Patak/Page'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getPayload } from 'payload'
import config from '@payload-config'

type Args = { params: Promise<{ project: string }> }
export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const result = await payload.find({collection:'projects',overrideAccess:false,limit:1000,pagination:false,where:{_status:{equals:'published'}}})
  return result.docs.filter(project => project.slug !== 'baran-townhouses').map(project => ({project:project.slug}))
}
export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { project: slug } = await params
  const { projects } = await getPatakData()
  const project = projects.find(item => item.slug === slug && item.href.startsWith('/projects/'))
  if (!project) return {}
  const title = project.seoTitle || `${project.name} | Patak Holdings`
  const description = project.seoDescription || project.description
  return {title,description,alternates:{canonical:project.href},openGraph:mergeOpenGraph({title,description,url:project.href,images:[{url:project.image,alt:project.name}]})}
}
export default async function Page({ params }: Args) {
  const { project: slug } = await params
  const { projects, draft } = await getPatakData()
  const project = projects.find(item => item.slug === slug && item.href.startsWith('/projects/'))
  if (!project) notFound()
  return <>{draft && <LivePreviewListener />}<ProjectDetail project={project} /></>
}
