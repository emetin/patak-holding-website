'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ContentSection } from '@/content/cms/sections'

export type ResidenceSummary = {
  id: string
  code: string
  title?: string | null
  slug?: string | null
  availability: string
  image?: string
  ownImage: boolean
  bedrooms: number
  bathrooms: number
  carSpaces?: number | null
  area?: string
  price?: string
  floorPlan?: string
  features: string[]
}
export function ResidenceDirectory({
  residences,
  content,
}: {
  residences: ResidenceSummary[]
  content?: ContentSection
}) {
  const [filter, setFilter] = useState<'all' | 'inquiries'>('all')
  const accepting = (unit: ResidenceSummary) => ['available', 'inquire'].includes(unit.availability)
  const visible = residences.filter((unit) => filter === 'all' || accepting(unit))
  if (!residences.length)
    return (
      <div className="patak-residence-empty">
        <p className="patak-eyebrow">{content?.secondaryButton ?? 'Speak with our leasing team'}</p>
        <h3 style={{ whiteSpace: 'pre-line' }}>
          {content?.detail ?? 'Let’s match your preferences\nwith the current options.'}
        </h3>
        <p>
          {content?.text ??
            'Individual residence information is published as it is confirmed. Tell us your requirements and preferred timing; our team will discuss current availability directly.'}
        </p>
        <a className="patak-text-link" href={content?.url ?? '#leasing-inquiry'}>
          {content?.button ?? 'Share your preferences'} <ArrowUpRight size={18} />
        </a>
      </div>
    )
  return (
    <>
      {residences.length > 1 && (
        <div className="patak-residence-filters" aria-label="Filter residences">
          <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All residences <span>{residences.length}</span>
          </button>
          <button aria-pressed={filter === 'inquiries'} onClick={() => setFilter('inquiries')}>
            Accepting inquiries <span>{residences.filter(accepting).length}</span>
          </button>
        </div>
      )}
      <p className="patak-result-count" role="status">
        {visible.length} {visible.length === 1 ? 'residence' : 'residences'} · availability is
        confirmed by our team
      </p>
      <div className="patak-residence-directory">
        {visible.map((unit) => (
          <article key={unit.id}>
            {unit.image && (
              <div className="patak-residence-photo">
                <Image
                  src={unit.image}
                  alt={
                    unit.ownImage ? unit.title || unit.code : 'Baran Townhouses project photography'
                  }
                  fill
                  sizes="(max-width:700px) 100vw, 50vw"
                />
                <span>{unit.ownImage ? 'Residence photography' : 'Project photography'}</span>
              </div>
            )}
            <div className="patak-residence-copy">
              <p className="patak-eyebrow">
                {unit.availability === 'inquire'
                  ? 'Contact us for availability'
                  : unit.availability}
              </p>
              <h3>{unit.title || unit.code}</h3>
              <p>
                {unit.bedrooms} bedrooms · {unit.bathrooms} bathrooms
                {unit.carSpaces != null && <> · {unit.carSpaces} parking spaces</>}
              </p>
              {unit.area && <p>{unit.area}</p>}
              {unit.price && <p className="patak-residence-price">{unit.price} / month</p>}
              {!!unit.features.length && (
                <ul>
                  {unit.features.slice(0, 3).map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              )}
              <div className="patak-residence-actions">
                {unit.slug && (
                  <Link className="patak-text-link" href={`/residences/${unit.slug}`}>
                    Explore residence <ArrowUpRight size={18} />
                  </Link>
                )}
                {unit.floorPlan && (
                  <a
                    href={unit.floorPlan}
                    className="patak-text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Floor plan <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      {!visible.length && (
        <p>
          No individual residences are currently listed for inquiries. Contact our team about other
          options.
        </p>
      )}
    </>
  )
}
