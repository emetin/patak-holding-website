import Link from 'next/link'

export default function ContentManagementGuide() {
  const rows = [
    [
      'Pages',
      'Page heroes, sections, images, links, visibility, additional blocks and new pages',
      '/admin/collections/pages',
    ],
    [
      'Projects',
      'Project covers, galleries, homepage slides, story, film, PDF, location and related articles',
      '/admin/collections/projects',
    ],
    [
      'Residences',
      'Unit information, availability, optional prices, galleries and floor plans',
      '/admin/collections/units',
    ],
    [
      'Media',
      'Images, films and PDFs; alt text, classification, credits and content usage',
      '/admin/collections/media',
    ],
    ['Blog', 'Articles, covers, content, SEO and related projects', '/admin/collections/posts'],
    [
      'Forms',
      'Connected inquiry wording or custom fields for forms placed in page blocks',
      '/admin/collections/forms',
    ],
    [
      'Submissions',
      'Original answers and private custom-form follow-up; linked native inquiries',
      '/admin/collections/form-submissions',
    ],
    [
      'Contact inquiries',
      'Contact status, owner, follow-up, notes and email delivery',
      '/admin/collections/contact-requests',
    ],
    [
      'Leasing inquiries',
      'Project/residence requests, viewing preferences, owner, follow-up and delivery',
      '/admin/collections/leasing-requests',
    ],
    ['Header', 'Navigation links, order and primary action', '/admin/globals/header'],
    ['Footer', 'Footer navigation, company wording and locations', '/admin/globals/footer'],
  ]
  return (
    <details style={{ marginBottom: 24 }}>
      <summary>Website content and inquiry management map</summary>
      <p>
        Business content is managed here. New independent forms and pages can be added without code.
        The established layout, validation rules, fonts and application code remain
        developer-managed.
      </p>
      <table style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Screen</th>
            <th>Controls</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, description, href]) => (
            <tr key={href}>
              <td style={{ padding: 8 }}>
                <Link href={href}>{label}</Link>
              </td>
              <td style={{ padding: 8 }}>{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Company settings below controls shared company details, default social image, browser icon,
        journal headings and perspectives. Technical integrations use the existing authenticated
        Payload REST/GraphQL APIs with the same roles; never expose administrator credentials in
        browser code.
      </p>
    </details>
  )
}
