import type { Metadata } from 'next'
import { cache } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getPatakData, mediaURL } from '@/content/getPatakData'
import { ProjectGallery } from '@/components/Patak/Interactive'
import { LeasingForm } from '@/components/Patak/LeasingForm'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { ArrowUpRight } from 'lucide-react'

type Args = { params: Promise<{ residence: string }> }
const getResidence = cache(async (slug: string) => {
  const data = await getPatakData()
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'units',
    depth: 1,
    limit: 1,
    draft: data.draft,
    overrideAccess: data.draft,
    where: {
      and: [
        { slug: { equals: slug } },
        ...(data.draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
  })
  const unit = result.docs[0]
  const projectId = typeof unit?.project === 'object' ? unit.project.id : unit?.project
  const project = data.projects.find((item) => item.id === projectId)
  return unit && project ? { ...data, unit, project } : null
})
export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const data = await getResidence((await params).residence)
  if (!data) return { title: 'Residence not found' }
  return {
    title: data.unit.seoTitle || `${data.unit.title || data.unit.code} | ${data.project.name}`,
    description: data.unit.seoDescription || data.unit.description || data.project.description,
    alternates: { canonical: `/residences/${data.unit.slug}` },
    ...(data.draft ? { robots: { index: false, follow: false } } : {}),
  }
}
export default async function ResidencePage({ params }: Args) {
  const data = await getResidence((await params).residence)
  if (!data) notFound()
  const { unit, project, draft, leasingForm } = data
  const cover = mediaURL(unit.cover) || project.image
  const gallery =
    unit.gallery?.map((row) => mediaURL(row.image)).filter((url): url is string => Boolean(url)) ||
    []
  const accepting =
    project.leasing &&
    ['inquire', 'available'].includes(unit.availability) &&
    unit._status === 'published'
  return (
    <main id="main-content" className="patak-page">
      {draft && <LivePreviewListener />}
      <section className="patak-detail-hero">
        <Image
          src={cover}
          alt={
            mediaURL(unit.cover) ? unit.title || unit.code : `${project.name} / project photography`
          }
          fill
          sizes="100vw"
          preload
        />
        <div className="patak-photo-shade" />
        <div className="patak-wrap patak-detail-hero-content">
          <Link href={project.href} className="patak-back-link">
            ← {project.name}
          </Link>
          <p className="patak-eyebrow">
            {project.location} /{' '}
            {mediaURL(unit.cover) ? 'Residence photography' : 'Project photography'}
          </p>
          <h1>{unit.title || unit.code}</h1>
          <a
            className="patak-button"
            href={accepting ? '#residence-inquiry' : '/contactus#contact-inquiry'}
          >
            {accepting ? 'Inquire about this residence' : 'Contact our team'}{' '}
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <section className="patak-section patak-wrap patak-two-columns">
        <div>
          <p className="patak-eyebrow">Residence / {unit.code}</p>
          <h2>
            A closer look
            <br />
            at your next home.
          </h2>
        </div>
        <div>
          {unit.description?.split(/\n\s*\n/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <p className="patak-eyebrow">
            {unit.availability === 'inquire' ? 'Contact us for availability' : unit.availability}
          </p>
          <dl className="patak-project-facts">
            <div>
              <dt>Bedrooms</dt>
              <dd>{unit.bedrooms}</dd>
            </div>
            <div>
              <dt>Bathrooms</dt>
              <dd>{unit.bathrooms}</dd>
            </div>
            {unit.carSpaces != null && (
              <div>
                <dt>Parking spaces</dt>
                <dd>{unit.carSpaces}</dd>
              </div>
            )}
            {unit.area != null && unit.areaUnit && (
              <div>
                <dt>Interior area</dt>
                <dd>
                  {unit.area} {unit.areaUnit}
                </dd>
              </div>
            )}
            {unit.showPrice && unit.monthlyRent != null && (
              <div>
                <dt>Monthly rent</dt>
                <dd>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: unit.currency || 'USD',
                  }).format(unit.monthlyRent)}
                </dd>
              </div>
            )}
          </dl>
          {!!unit.features?.length && (
            <ul className="patak-residence-features">
              {unit.features.map((feature, i) => (
                <li key={i}>{feature.text}</li>
              ))}
            </ul>
          )}
          {mediaURL(unit.floorPlan) && (
            <a
              className="patak-text-link"
              href={mediaURL(unit.floorPlan)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View floor plan <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </section>
      {!!gallery.length && (
        <section className="patak-section patak-wrap">
          <p className="patak-eyebrow">Residence photography</p>
          <h2>Explore the spaces.</h2>
          <ProjectGallery images={gallery} name={unit.title || unit.code} />
        </section>
      )}
      {accepting ? (
        <section id="residence-inquiry" className="patak-section patak-wrap patak-inquiry-layout">
          <aside className="patak-inquiry-aside">
            <p className="patak-eyebrow">Leasing / {unit.code}</p>
            <h2>
              Let’s find
              <br />
              your next space.
            </h2>
            <p>
              This residence is selected in your inquiry. Our team will confirm availability, lease
              terms and viewing arrangements.
            </p>
            <p>An inquiry does not reserve a home or confirm an appointment.</p>
          </aside>
          <LeasingForm
            project={project.slug}
            units={[unit]}
            selectedUnit={unit.id}
            presentation={leasingForm}
          />
        </section>
      ) : (
        <section className="patak-section patak-wrap">
          <h2>
            {unit._status !== 'published'
              ? 'Draft residence preview.'
              : 'Keep the conversation open.'}
          </h2>
          <p>
            {unit._status !== 'published'
              ? 'Publish this residence before accepting inquiries.'
              : 'This residence is not currently accepting individual inquiries. Contact our team about other options.'}
          </p>
          <Link className="patak-text-link" href="/contactus#contact-inquiry">
            Contact our team <ArrowUpRight size={18} />
          </Link>
        </section>
      )}
    </main>
  )
}
