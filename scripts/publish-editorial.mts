import 'dotenv/config'
import fs from 'node:fs/promises'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { editorialArticles, type EditorialArticle } from '../src/content/editorial.ts'
import type { Post } from '../src/payload-types.ts'
import { sections } from '../src/content/cms/sections.ts'

const payload = await getPayload({ config })
const context = { disableRevalidate: true }
const existing = await payload.find({ collection: 'posts', depth: 0, pagination: false })
await fs.mkdir('.local', { recursive: true })
await fs.writeFile(
  `.local/editorial-before-${Date.now()}.json`,
  JSON.stringify(existing.docs, null, 2),
)
const text = (value: string) => ({
  type: 'text',
  version: 1,
  text: value,
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
})
const paragraph = (value: string) => ({
  type: 'paragraph',
  version: 1,
  direction: 'ltr',
  format: '',
  indent: 0,
  children: [text(value)],
})
function content(article: EditorialArticle): Post['content'] {
  const children = article.sections.flatMap((section) => [
    {
      type: 'heading',
      tag: 'h2',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children: [text(section.heading)],
    },
    ...section.paragraphs.map(paragraph),
    ...(section.links || []).map((link) => ({
      type: 'paragraph',
      version: 1,
      direction: 'ltr',
      format: '',
      indent: 0,
      children: [
        {
          type: 'link',
          version: 3,
          direction: 'ltr',
          format: '',
          indent: 0,
          fields: { linkType: 'custom', url: link.url, newTab: false },
          children: [text(link.label)],
        },
      ],
    })),
  ])
  return {
    root: { type: 'root', version: 1, direction: 'ltr', format: '', indent: 0, children },
  } as Post['content']
}
const records: { id: string; slug: string; created: boolean; project: string }[] = []
const seoTitles = [
  'Inside Baran Townhouses',
  'Leasing at Baran Townhouses',
  'Denizli Office & Showroom: Project Story',
  'Miami & Houston Commercial Projects',
  'Lavender Dome Hotel: The Concept',
]
for (const article of editorialArticles) {
  const old = existing.docs.find((post) => post.slug === article.slug)
  if (old) {
    records.push({ id: old.id, slug: old.slug!, created: false, project: article.project })
    console.log(`Preserved existing article: ${article.slug}`)
    continue
  }
  const project = (
    await payload.find({
      collection: 'projects',
      where: { slug: { equals: article.project } },
      depth: 0,
      limit: 1,
    })
  ).docs[0]
  if (!project) throw new Error(`Missing related project: ${article.project}`)
  const category =
    (
      await payload.find({
        collection: 'categories',
        where: { slug: { equals: article.categorySlug } },
        limit: 1,
        depth: 0,
      })
    ).docs[0] ||
    (await payload.create({
      collection: 'categories',
      context,
      data: { title: article.category, slug: article.categorySlug },
    }))
  const post = await payload.create({
    collection: 'posts',
    context,
    data: {
      editorialKey: `2026-10-20:${article.slug}`,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      byline: 'Patak Holdings',
      coverCaption: article.caption,
      keyPoints: article.takeaways.map((point) => ({ text: point })),
      heroImage: typeof project.cover === 'object' ? project.cover.id : project.cover,
      relatedProject: project.id,
      categories: [category.id],
      content: content(article),
      publishedAt: '2026-10-20T09:00:00+03:00',
      _status: 'published',
      callToAction: {
        heading: article.ctaLabel,
        text:
          article.project === 'baran-townhouses'
            ? 'Explore the project or share your preferences with our leasing team.'
            : 'Continue with the project presentation or contact our team with your questions.',
        label: article.ctaLabel,
        url: article.ctaUrl,
      },
      meta: {
        title: `${seoTitles[editorialArticles.indexOf(article)]} | Patak Holdings`,
        description: article.excerpt,
        image: typeof project.cover === 'object' ? project.cover.id : project.cover,
      },
    },
  })
  records.push({ id: post.id, slug: article.slug, created: true, project: article.project })
  console.log(`Published: ${article.title}`)
}
for (const record of records.filter((record) => record.created)) {
  const related = records
    .filter((other) => other.id !== record.id)
    .sort((a, b) => Number(b.project === record.project) - Number(a.project === record.project))
    .slice(0, 3)
  await payload.update({
    collection: 'posts',
    id: record.id,
    context,
    data: { relatedPosts: related.map((post) => post.id) },
  })
}
console.log(
  `Editorial bundle complete: ${records.filter((record) => record.created).length} new / ${records.length} total bundle articles. Existing content preserved.`,
)
const aboutPages = await payload.find({
  collection: 'pages',
  where: { slug: { in: ['who-we-are', 'about-us'] } },
  depth: 0,
  pagination: false,
})
await fs.writeFile(
  `.local/corporate-editorial-before-${Date.now()}.json`,
  JSON.stringify(aboutPages.docs, null, 2),
)
for (const page of aboutPages.docs) {
  if (page.editorialVersion === 1) continue
  await payload.update({
    collection: 'pages',
    id: page.id,
    context,
    data: {
      editorialVersion: 1,
      sections: {
        ...page.sections,
        aboutTimeline: { ...sections.aboutTimeline.seed, enabled: true },
        aboutApproach: { ...sections.aboutApproach.seed, enabled: true },
      },
    },
  })
}
process.exit(0)
