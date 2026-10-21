import Link from 'next/link'
export default function PageConnections({ data }: { data?: { slug?: string } }) {
  const slug = data?.slug || ''
  return (
    <div
      style={{
        padding: 16,
        border: '1px solid var(--theme-elevation-200)',
        borderRadius: 6,
        marginBottom: 24,
      }}
    >
      <strong>This screen controls the content of the website page.</strong>
      <p>
        {slug === 'home'
          ? 'Manage opening slides in Projects. Edit the portfolio heading and the sections below it here.'
          : 'The hero and expandable sections below follow their order on the website.'}{' '}
        Turn off “Show this section” to hide a section. Save and preview your changes, then publish
        when ready.
      </p>
      <a href={slug === 'home' ? '/' : `/${slug}`} target="_blank" rel="noopener noreferrer">
        Open page on website ↗
      </a>
      <details style={{ marginTop: 12 }}>
        <summary>Related content</summary>
        <p>
          <Link href="/admin/collections/projects">Projects and galleries</Link> ·{' '}
          <Link href="/admin/collections/forms">Form settings</Link> ·{' '}
          <Link href="/admin/globals/site-settings">Company settings</Link>
        </p>
      </details>
    </div>
  )
}
