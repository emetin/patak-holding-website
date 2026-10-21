import React from 'react'
import Link from 'next/link'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { hasRole } from '@/access/roles'
import './index.scss'

export default async function BeforeDashboard() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) return null
  const editorial = hasRole(user, ['admin', 'editor'])
  const inquiries = hasRole(user, ['admin', 'leasing'])
  const cards: Array<{ title: string; description: string; href: string; count?: number }> = []
  if (editorial) {
    const results = await Promise.all([
      payload.count({ collection: 'projects', overrideAccess: false, user }),
      payload.count({ collection: 'pages', overrideAccess: false, user }),
      payload.count({ collection: 'media', overrideAccess: false, user }),
      payload.count({ collection: 'posts', overrideAccess: false, user }),
    ])
    cards.push(
      {
        title: 'Projects',
        description: 'Photography, galleries, status and display order',
        href: '/admin/collections/projects',
        count: results[0].totalDocs,
      },
      {
        title: 'Pages',
        description: 'Website pages, headings and section content',
        href: '/admin/collections/pages',
        count: results[1].totalDocs,
      },
      {
        title: 'Media library',
        description: 'Photography, renders, floor plans and files',
        href: '/admin/collections/media',
        count: results[2].totalDocs,
      },
      {
        title: 'Blog / project news',
        description: 'Drafts, previews and publishing',
        href: '/admin/collections/posts',
        count: results[3].totalDocs,
      },
    )
  }
  if (inquiries) {
    const [leasing, leasingFollowUps, customFollowUps, contact, followUps] = await Promise.all([
      payload.count({
        collection: 'leasing-requests',
        overrideAccess: false,
        user,
        where: { status: { equals: 'new' } },
      }),
      payload.count({
        collection: 'leasing-requests',
        overrideAccess: false,
        user,
        where: {
          and: [
            { followUpAt: { less_than_equal: new Date().toISOString() } },
            { status: { not_in: ['completed', 'cancelled'] } },
          ],
        },
      }),
      payload.count({
        collection: 'form-submissions',
        overrideAccess: false,
        user,
        where: {
          and: [
            { sourceKey: { exists: false } },
            { 'workflow.followUpAt': { less_than_equal: new Date().toISOString() } },
            { 'workflow.status': { not_equals: 'closed' } },
          ],
        },
      }),
      payload.count({
        collection: 'contact-requests',
        overrideAccess: false,
        user,
        where: { status: { equals: 'new' } },
      }),
      payload.count({
        collection: 'contact-requests',
        overrideAccess: false,
        user,
        where: {
          and: [
            { followUpAt: { less_than_equal: new Date().toISOString() } },
            { status: { not_equals: 'closed' } },
          ],
        },
      }),
    ])
    cards.push(
      {
        title: 'New leasing inquiries',
        description: `Availability conversations · ${leasingFollowUps.totalDocs} follow-ups due`,
        href: '/admin/collections/leasing-requests',
        count: leasing.totalDocs,
      },
      {
        title: 'New contact inquiries',
        description: `Contact and partnership messages · ${followUps.totalDocs} follow-ups due`,
        href: '/admin/collections/contact-requests',
        count: contact.totalDocs,
      },
      {
        title: 'Custom form follow-ups due',
        description: 'Private status, ownership and notes for independent forms',
        href: '/admin/collections/form-submissions',
        count: customFollowUps.totalDocs,
      },
    )
  }
  return (
    <section className="before-dashboard" aria-label="Patak management overview">
      <div className="before-dashboard__heading">
        <div>
          <p className="before-dashboard__eyebrow">PATAK HOLDINGS / ADMINISTRATION</p>
          <h2>Hello, {user.name || 'team member'}.</h2>
          <p>Manage content, review publications and follow up on inquiries.</p>
        </div>
        <a className="before-dashboard__website" href="/" target="_blank" rel="noopener noreferrer">
          View website ↗
        </a>
      </div>
      <div className="before-dashboard__cards">
        {cards.map((card) => (
          <Link className="before-dashboard__card" key={card.href} href={card.href}>
            <span className="before-dashboard__count">{card.count}</span>
            <h3>
              {card.title} <span aria-hidden="true">↗</span>
            </h3>
            <p>{card.description}</p>
          </Link>
        ))}
      </div>
      <nav className="before-dashboard__shortcuts" aria-label="Administration shortcuts">
        {editorial && (
          <>
            <Link href="/admin/collections/projects/create">+ Add project</Link>
            <Link href="/admin/collections/posts/create">+ Add post</Link>
            <Link href="/admin/collections/units">Residences / availability</Link>
            <Link href="/admin/globals/site-settings">Company settings</Link>
            <Link href="/admin/globals/header">Header</Link>
            <Link href="/admin/globals/footer">Footer</Link>
            <Link href="/admin/collections/forms">Forms</Link>
          </>
        )}
        {hasRole(user, ['admin']) && (
          <Link href="/admin/collections/users">Team and permissions</Link>
        )}
        {inquiries && <Link href="/admin/collections/form-submissions">All form submissions</Link>}
      </nav>
      <div className="before-dashboard__help">
        <details>
          <summary>Quick start guide</summary>
          <ul>
            <li>
              <b>Pages:</b> Open Home, About us or Contact by name. Edit the hero and expandable
              sections, save your draft, check Preview, then Publish changes.
            </li>
            <li>
              <b>Header / Footer:</b> Edit navigation labels and order here. Removing a link removes
              it from the website.
            </li>
            <li>
              <b>Projects / Blog / Media:</b> Manage project galleries, opening slides, posts and
              image files.
            </li>
            <li>
              <b>Forms / Form submissions:</b> Edit form text, review answers and open the linked
              contact or leasing inquiry to manage follow-up.
            </li>
          </ul>
        </details>
        <details>
          <summary>Technical status</summary>
          <p>
            Media:{' '}
            {process.env.BLOB_READ_WRITE_TOKEN
              ? 'Cloud storage is configured.'
              : 'Local storage; persistent storage is required for production.'}
          </p>
          <p>
            Email:{' '}
            {process.env.SMTP_HOST && process.env.SMTP_FROM_ADDRESS
              ? 'SMTP is configured; actual delivery requires separate verification.'
              : 'SMTP is not configured. Inquiries are saved in the panel.'}
          </p>
          <p>
            Scheduled publishing is checked while the server is running. Vercel requires cron and
            CRON_SECRET.
          </p>
        </details>
      </div>
    </section>
  )
}
