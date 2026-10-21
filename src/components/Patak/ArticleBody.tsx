import type { Post } from '@/payload-types'
import RichText from '@/components/RichText'

export function articleText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  if (Array.isArray(node)) return node.map(articleText).join(' ')
  const value = node as { text?: string; children?: unknown; root?: unknown }
  return value.text || articleText(value.children || value.root)
}
export function readingMinutes(content: Post['content']) {
  return Math.max(1, Math.ceil(articleText(content).split(/\s+/).filter(Boolean).length / 200))
}
export function ArticleBody({ post }: { post: Post }) {
  const sections: { id: string; title?: string; nodes: Post['content']['root']['children'] }[] = []
  for (const node of post.content.root.children) {
    if (node.type === 'heading' && (node as { tag?: string }).tag === 'h2') {
      sections.push({
        id: `article-section-${sections.length + 1}`,
        title: articleText(node),
        nodes: [node],
      })
    } else {
      if (!sections.length) sections.push({ id: 'article-introduction', nodes: [] })
      sections[sections.length - 1].nodes.push(node)
    }
  }
  const hasSidebar = Boolean(post.keyPoints?.length || sections.some((section) => section.title))
  return (
    <div
      className={`patak-wrap patak-article-layout${hasSidebar ? '' : ' patak-article-layout-single'}`}
    >
      {hasSidebar && (
        <aside className="patak-article-sidebar">
          {!!post.keyPoints?.length && (
            <div className="patak-article-keypoints">
              <p className="patak-eyebrow">At a glance</p>
              <ul>
                {post.keyPoints.map((point, i) => (
                  <li key={i}>{point.text}</li>
                ))}
              </ul>
            </div>
          )}
          {sections.some((section) => section.title) && (
            <nav aria-label="Article contents">
              <p className="patak-eyebrow">In this article</p>
              {sections
                .filter((section) => section.title)
                .map((section) => (
                  <a href={`#${section.id}`} key={section.id}>
                    {section.title}
                  </a>
                ))}
            </nav>
          )}
        </aside>
      )}
      <article className="patak-article-body">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <RichText
              data={{ ...post.content, root: { ...post.content.root, children: section.nodes } }}
              enableGutter={false}
            />
          </section>
        ))}
      </article>
    </div>
  )
}
