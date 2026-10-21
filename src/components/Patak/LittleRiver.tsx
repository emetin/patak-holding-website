import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { PatakPageCopy } from '@/content/patak'
import { getSection, type ContentSection } from '@/content/cms/sections'
import { LocationMap } from './LocationMap'

function DistrictPhoto({
  content,
  preload = false,
}: {
  content: ContentSection
  preload?: boolean
}) {
  if (!content.image) return null
  return (
    <figure className="patak-district-photo">
      <Image
        src={content.image}
        alt={content.caption || 'Little River neighborhood, Miami'}
        width={1600}
        height={900}
        sizes="(max-width: 800px) 100vw, 90vw"
        preload={preload}
      />
      <figcaption>
        <span>{content.caption}</span>
        {content.secondaryUrl && (
          <a href={content.secondaryUrl} target="_blank" rel="noopener noreferrer">
            {content.secondaryButton}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        {content.secondaryUrl?.startsWith('https://commons.wikimedia.org/') && (
          <span>
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY-SA 3.0
            </a>{' '}
            · Resized / WebP; image adaptations under the same license.
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export function LittleRiverFeature({ copy }: { copy?: PatakPageCopy }) {
  const content = getSection(copy, 'littleRiverFeature')
  if (content.enabled === false) return null
  return (
    <section className="patak-section patak-wrap patak-district-feature">
      <DistrictPhoto content={content} />
      <div>
        <div className="patak-accent-heading">
          <div>
            <p className="patak-eyebrow">{content.eyebrow}</p>
            <h2 style={{ whiteSpace: 'pre-line' }}>{content.title}</h2>
          </div>
        </div>
        <div>
          <p>{content.text}</p>
          {content.url && (
            <Link className="patak-text-link" href={content.url}>
              {content.button} <ArrowUpRight size={19} />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export function LittleRiverContent({ copy }: { copy?: PatakPageCopy }) {
  const overview = getSection(copy, 'littleRiverOverview')
  const highlights = getSection(copy, 'littleRiverHighlights')
  const sources = getSection(copy, 'littleRiverSources')
  const map = getSection(copy, 'littleRiverMap')
  return (
    <>
      {overview.enabled !== false && (
        <div className="patak-wrap">
          <DistrictPhoto content={overview} preload />
        </div>
      )}
      <section
        hidden={overview.enabled === false}
        className="patak-section patak-wrap patak-two-columns"
      >
        <div>
          <p className="patak-eyebrow">{overview.eyebrow}</p>
          <h2>{overview.title}</h2>
        </div>
        <div>
          <p className="patak-lead">{overview.text}</p>
          <p>{overview.detail}</p>
          {overview.url && (
            <Link className="patak-text-link" href={overview.url}>
              {overview.button} <ArrowUpRight size={19} />
            </Link>
          )}
        </div>
      </section>
      <section hidden={highlights.enabled === false} className="patak-section patak-wrap">
        <p className="patak-eyebrow">{highlights.eyebrow}</p>
        <h2>{highlights.title}</h2>
        <div className="patak-experience-highlights">
          {highlights.items?.map((item, index) => (
            <article key={index}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      {highlights.enabled !== false && (
        <div className="patak-wrap">
          <DistrictPhoto content={highlights} />
        </div>
      )}
      <section
        hidden={map.enabled === false}
        className="patak-section patak-wrap"
        aria-label="Little River area map"
      >
        <LocationMap address={map.text || ''} title={map.title || ''} />
        <p>{map.caption}</p>
      </section>
      <section
        hidden={sources.enabled === false}
        className="patak-section patak-wrap patak-two-columns"
      >
        <div>
          <p className="patak-eyebrow">{sources.eyebrow}</p>
          <h2>{sources.title}</h2>
        </div>
        <div>
          <p>{sources.text}</p>
          <p>{sources.detail}</p>
          <ul>
            {sources.items?.map((item, index) => (
              <li key={index}>
                <a
                  className="patak-text-link"
                  href={item.url || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.title} <ArrowUpRight size={16} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
