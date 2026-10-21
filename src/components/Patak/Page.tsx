import { AboutPageContent, ContactPageContent } from './Corporate'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight, Phone, MapPin, Building2, KeyRound, HardHat } from 'lucide-react'
import { pageContent, type PatakSlug, type PatakProject } from '@/content/patak'
import { HeroCarousel, ProjectExplorer, ProjectGallery, ProjectSlider } from './Interactive'
import { getPatakData, mediaURL } from '@/content/getPatakData'
import { LeasingForm } from './LeasingForm'
import { LocationMap } from './LocationMap'
import { notFound } from 'next/navigation'
import type { PatakPageCopy } from '@/content/patak'
import { getSection, type ContentSection } from '@/content/cms/sections'
import { projectStatusLabel } from '@/content/projectStatus'
import { ProjectExperience } from './Experience'
import { ProjectJournal as Journal } from './ProjectJournal'
import { ResidenceDirectory } from './ResidenceDirectory'
import { LittleRiverContent, LittleRiverFeature } from './LittleRiver'

function HomeLeasingGuide({ content }: { content: ContentSection }) {
  if (content.enabled === false) return null
  return (
    <section className="patak-section patak-wrap patak-leasing-guide">
      <SectionHeading label={content.eyebrow} title={content.title} description={content.text} />
      <ol>
        {content.items?.map((item, i) => (
          <li key={i}>
            {item.image && (
              <figure className="patak-step-photo">
                <Image
                  src={item.image}
                  alt={item.label || item.title || 'Project detail'}
                  width={720}
                  height={480}
                  sizes="(max-width: 800px) 100vw, 33vw"
                />
                {item.label && <figcaption>{item.label}</figcaption>}
              </figure>
            )}
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
      {content.url && (
        <Link className="patak-text-link" href={content.url}>
          {content.button} <ArrowUpRight size={18} />
        </Link>
      )}
    </section>
  )
}
function HomeQuestions({ content }: { content: ContentSection }) {
  if (content.enabled === false) return null
  return (
    <section className="patak-section patak-wrap patak-two-columns">
      <SectionHeading label={content.eyebrow} title={content.title} />
      <div className="patak-contact-faq patak-question-list">
        {content.items?.map((item, i) => (
          <details key={i}>
            <summary>{item.title}</summary>
            <p>{item.text}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
async function Perspectives() {
  const { settings } = await getPatakData()
  if (!settings.testimonials?.length || settings.perspectivesContent?.enabled === false) return null
  return (
    <section className="patak-section patak-wrap">
      <p className="patak-eyebrow">{settings.perspectivesContent?.eyebrow ?? 'In their words'}</p>
      <h2>{settings.perspectivesContent?.title ?? 'Relationships behind the work.'}</h2>
      <div className="patak-perspectives">
        {settings.testimonials.map((item, i) => (
          <figure key={i}>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              {item.name}
              {item.role && <span>{item.role}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function SectionHeading({
  label,
  title,
  description,
}: {
  label?: string | null
  title?: string | null
  description?: string | null
}) {
  return (
    <div className="patak-accent-heading patak-section-heading">
      <div>
        <p className="patak-eyebrow">{label}</p>
        <h2 style={{ whiteSpace: 'pre-line' }}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

export async function ContactSection() {
  const { company, settings } = await getPatakData()
  const content = settings.sharedContact
  if (!content || content.enabled === false) return null
  return (
    <section className="patak-contact">
      <div className="patak-wrap patak-contact-inner">
        <div>
          <p className="patak-eyebrow">{content.eyebrow}</p>
          <h2 style={{ whiteSpace: 'pre-line' }}>{content.title}</h2>
          <p>{content.text}</p>
        </div>
        <div className="patak-contact-details">
          {content.url && (
            <Link href={content.url}>
              <ArrowUpRight size={23} />
              <span>
                <small>{content.secondaryButton}</small>
                {content.button}
              </span>
              <ArrowUpRight size={21} />
            </Link>
          )}
          <a href={company.telephone}>
            <Phone size={23} />
            <span>
              <small>{content.detail}</small>
              {company.phone}
            </span>
            <ArrowUpRight size={21} />
          </a>
          <a href={company.map} target="_blank" rel="noopener noreferrer">
            <MapPin size={24} />
            <span>
              <small>{content.caption}</small>
              {company.address}
            </span>
            <ArrowUpRight size={21} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

async function BaranFeature({ content }: { content: ContentSection }) {
  const { projects } = await getPatakData()
  const baran = projects.find((project) => project.slug === 'baran-townhouses')
  if (!baran || content.enabled === false) return null
  return (
    <section className="patak-leasing-feature">
      <div className="patak-leasing-photo">
        <Image
          src={content.image || baran.image}
          alt="Completed Baran Townhouses, aerial view of the residences"
          fill
          sizes="(max-width: 800px) 100vw, 55vw"
        />
      </div>
      <div className="patak-leasing-copy">
        <p className="patak-eyebrow">{content.eyebrow}</p>
        <h2 style={{ whiteSpace: 'pre-line' }}>{content.title}</h2>
        <p>{content.text}</p>
        <div className="patak-mini-stats">
          {content.items?.map((item, index) => (
            <span key={index}>
              <strong>{item.value}</strong>
              {item.label}
            </span>
          ))}
        </div>
        <Link className="patak-button" href={content.url || '#'}>
          {content.button} <ArrowUpRight size={20} />
        </Link>
      </div>
    </section>
  )
}

function PageHeading({ slug, copy }: { slug: PatakSlug; copy?: PatakPageCopy }) {
  const content = copy || pageContent[slug]
  return (
    <section className="patak-page-heading patak-wrap">
      <p className="patak-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        {slug === 'under-construction-projects'
          ? 'Concepts & future projects'
          : slug.replaceAll('-', ' ')}
      </p>
      <div className="patak-accent-heading">
        <div>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
        </div>
      </div>
    </section>
  )
}

function CompanyCards({ content }: { content: ContentSection }) {
  return (
    <div className="patak-company-grid">
      {content.items?.map((business, index) => (
        <article key={index}>
          <p className="patak-eyebrow">{business.eyebrow}</p>
          <h3>{business.title}</h3>
          <p>{business.text}</p>
          <a
            className="patak-text-link"
            href={business.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.button} <ArrowUpRight size={18} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </article>
      ))}
    </div>
  )
}

async function BaranDetail({ copy }: { copy?: PatakPageCopy }) {
  const { projects, units, company, leasingForm } = await getPatakData()
  const baran = projects.find((project) => project.slug === 'baran-townhouses')
  const facts = getSection(copy, 'baranFacts'),
    overview = getSection(copy, 'baranOverview'),
    gallery = getSection(copy, 'baranGallery'),
    design = getSection(copy, 'baranDesign'),
    residences = getSection(copy, 'baranUnits'),
    leasing = getSection(copy, 'baranLeasing'),
    location = getSection(copy, 'baranLocation'),
    inquiry = getSection(copy, 'baranInquiry')
  if (!baran) notFound()
  return (
    <>
      <section className="patak-detail-hero">
        <Image
          src={baran.image}
          alt="The completed Baran Townhouses in Miami"
          fill
          sizes="100vw"
          preload
          style={{ objectPosition: '50% 65%' }}
        />
        <div className="patak-photo-shade" />
        <div className="patak-wrap patak-detail-hero-content">
          <Link className="patak-back-link" href="/our-projects">
            ← All projects
          </Link>
          <p className="patak-eyebrow">
            {baran.status} / {baran.type} / {baran.location}
          </p>
          <h1 style={{ whiteSpace: 'pre-line' }}>{copy?.heading}</h1>
          <p>{copy?.introduction}</p>
          <a className="patak-button" href="#leasing">
            {copy?.button} <ArrowDownIcon />
          </a>
        </div>
      </section>
      <section hidden={facts.enabled === false} className="patak-stats patak-wrap">
        {facts.items?.map((item, index) => (
          <div key={index}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>
      <section
        hidden={overview.enabled === false}
        className="patak-section patak-wrap patak-two-columns"
      >
        <SectionHeading label={overview.eyebrow} title={overview.title} />
        <div>
          <p>{baran.description}</p>
          <p>{overview.text}</p>
        </div>
      </section>
      <ProjectExperience content={baran.experience} />
      <section hidden={gallery.enabled === false} className="patak-section patak-wrap">
        <SectionHeading label={gallery.eyebrow} title={gallery.title} description={gallery.text} />
        <ProjectGallery name={baran.name} images={baran.gallery} captions={baran.galleryCaptions} />
      </section>
      <section hidden={design.enabled === false} className="patak-section patak-wrap">
        <SectionHeading label={design.eyebrow} title={design.title} description={design.text} />
        <ProjectGallery name="Baran interior design render" images={design.images || []} />
      </section>
      <section hidden={residences.enabled === false} className="patak-section patak-wrap">
        <SectionHeading label={residences.eyebrow} title={residences.title} />
        <ResidenceDirectory
          content={residences}
          residences={units.map((unit) => ({
            id: unit.id,
            code: unit.code,
            title: unit.title,
            slug: unit.slug,
            availability: unit.availability,
            image: mediaURL(unit.cover) || baran.image,
            ownImage: Boolean(mediaURL(unit.cover)),
            bedrooms: unit.bedrooms,
            bathrooms: unit.bathrooms,
            carSpaces: unit.carSpaces,
            area: unit.area != null && unit.areaUnit ? `${unit.area} ${unit.areaUnit}` : undefined,
            price:
              unit.showPrice && unit.monthlyRent != null
                ? new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: unit.currency || 'USD',
                  }).format(unit.monthlyRent)
                : undefined,
            floorPlan: mediaURL(unit.floorPlan),
            features: (unit.features || []).map((feature) => feature.text),
          }))}
        />
      </section>
      <section
        id="leasing"
        hidden={leasing.enabled === false}
        className="patak-section patak-wrap patak-leasing-information"
      >
        <div>
          <p className="patak-eyebrow">{leasing.eyebrow}</p>
          <h2>{leasing.title}</h2>
          <p>{leasing.text}</p>
        </div>
        <div>
          <a className="patak-button" href={company.telephone}>
            {leasing.button} <Phone size={18} />
          </a>
          <Link className="patak-text-link" href={leasing.secondaryUrl || '#'}>
            {leasing.secondaryButton} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      {
        <section hidden={location.enabled === false} className="patak-section patak-wrap">
          <SectionHeading
            label={location.eyebrow}
            title={location.title}
            description={baran.address ? undefined : location.text}
          />
          <LocationMap
            address={baran.address || baran.location}
            title={baran.address ? baran.name : `${baran.location} / Area overview`}
          />
        </section>
      }
      {baran.leasing && (
        <section
          hidden={inquiry.enabled === false}
          id="leasing-inquiry"
          className="patak-section patak-wrap patak-form-section patak-inquiry-layout"
        >
          <aside className="patak-inquiry-aside">
            <SectionHeading
              label={inquiry.eyebrow}
              title={inquiry.title}
              description={inquiry.text}
            />
            <ol className="patak-inquiry-steps">
              {inquiry.items?.map((item, index) => (
                <li key={index}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item.text}
                </li>
              ))}
            </ol>
            <a className="patak-text-link" href={company.telephone}>
              {inquiry.button} {company.phone} <Phone size={18} />
            </a>
          </aside>
          <LeasingForm project={baran.slug} units={units} presentation={leasingForm} />
        </section>
      )}
      <Journal projectId={baran.id} content={getSection(copy, 'baranJournal')} />
    </>
  )
}
function ArrowDownIcon() {
  return <ArrowRight size={18} style={{ transform: 'rotate(90deg)' }} />
}

export async function ProjectDetail({ project }: { project: PatakProject }) {
  const { projects } = await getPatakData()
  const overview = project.content?.overview || { enabled: false },
    gallery = project.content?.gallery || { enabled: false },
    location = project.content?.location || { enabled: false },
    related = project.content?.related || { enabled: false }
  return (
    <main id="main-content" className="patak-page">
      <section className="patak-detail-hero">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="100vw"
          preload
          style={{
            objectPosition: project.slug === 'denizli-office-showroom' ? '50% 65%' : 'center',
          }}
        />
        <div className="patak-photo-shade" />
        <div className="patak-wrap patak-detail-hero-content">
          <Link className="patak-back-link" href="/our-projects">
            ← All projects
          </Link>
          <p className="patak-eyebrow">
            {projectStatusLabel(project.status)} / {project.type}
          </p>
          <h1>{project.name}</h1>
          <p>{project.location}</p>
        </div>
      </section>
      <section
        hidden={overview.enabled === false}
        className="patak-section patak-wrap patak-two-columns"
      >
        <SectionHeading label={overview.eyebrow} title={overview.title} />
        <div>
          <p>{project.description}</p>
          {overview.text && <p>{overview.text}</p>}
          <dl className="patak-project-facts">
            <div>
              <dt>Status</dt>
              <dd>{projectStatusLabel(project.status)}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{project.type}</dd>
            </div>
            <div>
              <dt>Location / focus</dt>
              <dd>{project.location}</dd>
            </div>
          </dl>
        </div>
      </section>
      <ProjectExperience content={project.experience} />
      <section hidden={gallery.enabled === false} className="patak-section patak-wrap">
        <SectionHeading label={gallery.eyebrow} title={gallery.title} />
        <ProjectGallery
          images={project.gallery}
          name={project.name}
          captions={project.galleryCaptions}
        />
      </section>
      {project.status === 'Completed' && (
        <section hidden={location.enabled === false} className="patak-section patak-wrap">
          <SectionHeading
            label={location.eyebrow}
            title={location.title}
            description={project.address ? undefined : location.text}
          />
          <LocationMap
            address={project.address || project.location}
            title={project.address ? project.name : `${project.location} / Area overview`}
          />
        </section>
      )}
      <section hidden={related.enabled === false} className="patak-section patak-wrap">
        <SectionHeading label={related.eyebrow} title={related.title} />
        <ProjectSlider projects={projects} />
      </section>
      <Journal projectId={project.id} content={project.content?.journal} />
      <ContactSection />
    </main>
  )
}

export async function PatakPage({
  slug,
  copy,
  additionalContent,
}: {
  slug: PatakSlug
  copy?: PatakPageCopy
  additionalContent?: React.ReactNode
}) {
  const { projects } = await getPatakData()
  const portfolio = getSection(copy, 'homePortfolio'),
    intro = getSection(copy, 'homeIntro'),
    services = getSection(copy, 'homeServices'),
    companyContent = getSection(copy, 'companies')
  return (
    <main id="main-content" className="patak-page">
      {slug === 'home' ? (
        <>
          <HeroCarousel projects={projects} />
          <section
            hidden={portfolio.enabled === false}
            id="selected-projects"
            className="patak-section patak-wrap"
          >
            <SectionHeading
              label={portfolio.eyebrow}
              title={copy?.heading}
              description={copy?.introduction}
            />
            <ProjectSlider projects={projects} />
          </section>
          <section
            hidden={intro.enabled === false}
            className="patak-section patak-wrap patak-two-columns"
          >
            <SectionHeading label={intro.eyebrow} title={intro.title} />
            <div>
              <p>{intro.text}</p>
              <p>{intro.detail}</p>
              {intro.url && (
                <Link className="patak-text-link" href={intro.url}>
                  {intro.button}
                  <ArrowUpRight size={19} />
                </Link>
              )}
            </div>
          </section>
          <BaranFeature content={getSection(copy, 'homeLeasing')} />
          <LittleRiverFeature copy={copy} />
          <HomeLeasingGuide content={getSection(copy, 'homeJourney')} />
          <section hidden={services.enabled === false} className="patak-section patak-wrap">
            <SectionHeading label={services.eyebrow} title={services.title} />
            <div className="patak-services">
              {services.items?.map((service, index) => {
                const Icon = [HardHat, Building2, KeyRound][index] || Building2
                return (
                  <Link key={index} href={service.url || '#'}>
                    {service.image && (
                      <figure className="patak-service-photo">
                        <Image
                          src={service.image}
                          alt={service.label || service.title || 'Patak project'}
                          width={720}
                          height={480}
                          sizes="(max-width: 800px) 100vw, 33vw"
                        />
                        {service.label && <figcaption>{service.label}</figcaption>}
                      </figure>
                    )}
                    <Icon size={34} strokeWidth={1.5} />
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <ArrowUpRight size={23} />
                  </Link>
                )
              })}
            </div>
          </section>
          <Journal content={getSection(copy, 'homeJournal')} />
          <Perspectives />
          <HomeQuestions content={getSection(copy, 'homeQuestions')} />
        </>
      ) : slug === 'who-we-are' || slug === 'about-us' ? (
        <AboutPageContent copy={copy} />
      ) : slug === 'contactus' ? (
        <ContactPageContent copy={copy} />
      ) : slug === 'baran-townhouses' ? (
        <BaranDetail copy={copy} />
      ) : (
        <>
          <PageHeading slug={slug} copy={copy} />
          {slug === 'little-river' && <LittleRiverContent copy={copy} />}
          {(slug === 'our-projects' ||
            slug === 'completed-projects' ||
            slug === 'under-construction-projects') && (
            <section className="patak-section patak-wrap patak-explorer-section">
              <ProjectExplorer
                projects={projects}
                initial={
                  slug === 'completed-projects'
                    ? 'Completed'
                    : slug === 'under-construction-projects'
                      ? 'Concept & prototype'
                      : 'All projects'
                }
              />
            </section>
          )}
          {slug === 'our-companies' && (
            <section hidden={companyContent.enabled === false} className="patak-section patak-wrap">
              <SectionHeading label={companyContent.eyebrow} title={companyContent.title} />
              <CompanyCards content={companyContent} />
            </section>
          )}
        </>
      )}
      {additionalContent}
      {slug !== 'contactus' && <ContactSection />}
    </main>
  )
}
