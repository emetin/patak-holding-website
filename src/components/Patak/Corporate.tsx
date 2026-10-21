import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight, Phone, MapPin } from 'lucide-react'
import { getPatakData } from '@/content/getPatakData'
import { ProjectSlider } from './Interactive'
import { LocationMap } from './LocationMap'
import { ContactForm } from './ContactForm'
import { getSection } from '@/content/cms/sections'
import type { PatakPageCopy as Copy } from '@/content/patak'
import { ProjectJournal as Journal } from './ProjectJournal'
import { LittleRiverFeature } from './LittleRiver'
const Paragraphs = ({ text }: { text?: string | null }) => (
  <>
    {text
      ?.split(/\n\s*\n/)
      .filter(Boolean)
      .map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
  </>
)
export async function AboutPageContent({ copy }: { copy?: Copy }) {
  const { projects } = await getPatakData()
  const story = getSection(copy, 'aboutStory'),
    facts = getSection(copy, 'aboutFacts'),
    focus = getSection(copy, 'aboutFocus'),
    founder = getSection(copy, 'founder'),
    portfolio = getSection(copy, 'aboutPortfolio')
  const timeline = getSection(copy, 'aboutTimeline'),
    approach = getSection(copy, 'aboutApproach')
  return (
    <>
      <section className="patak-corporate-hero">
        {copy?.heroImage && (
          <Image src={copy.heroImage} alt={copy.caption || ''} fill sizes="100vw" preload />
        )}
        <div className="patak-photo-shade" />
        <div className="patak-wrap patak-corporate-hero-copy">
          <p className="patak-eyebrow">{copy?.eyebrow}</p>
          <h1 style={{ whiteSpace: 'pre-line' }}>{copy?.heading}</h1>
          <p>{copy?.introduction}</p>
          <a className="patak-text-link" href="#our-story">
            {copy?.button}
            <ArrowRight size={19} />
          </a>
        </div>
        <span className="patak-corporate-caption">{copy?.caption}</span>
      </section>
      <section
        id="our-story"
        hidden={story.enabled === false}
        className="patak-section patak-wrap patak-story-grid"
      >
        <div>
          <p className="patak-eyebrow">{story.eyebrow}</p>
          <h2 style={{ whiteSpace: 'pre-line' }}>{story.title}</h2>
        </div>
        <div>
          <p className="patak-lead">{story.text}</p>
          <Paragraphs text={story.detail} />
          {story.button && story.url && (
            <Link className="patak-text-link" href={story.url}>
              {story.button}
              <ArrowUpRight size={19} />
            </Link>
          )}
        </div>
      </section>
      <section hidden={facts.enabled === false} className="patak-corporate-numbers patak-wrap">
        <div>
          <strong>{projects.filter((project) => project.status === 'Completed').length}</strong>
          <span>{facts.text}</span>
        </div>
        {facts.items?.map((item, index) => (
          <div key={index}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>
      <LittleRiverFeature copy={copy} />
      <section hidden={timeline.enabled === false} className="patak-section patak-wrap">
        <p className="patak-eyebrow">{timeline.eyebrow}</p>
        <h2 style={{ whiteSpace: 'pre-line' }}>{timeline.title}</h2>
        <ol className="patak-company-timeline">
          {timeline.items?.map((item, i) => (
            <li key={i}>
              <span>{item.value}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section hidden={approach.enabled === false} className="patak-section patak-wrap">
        <p className="patak-eyebrow">{approach.eyebrow}</p>
        <h2>{approach.title}</h2>
        <div className="patak-experience-highlights">
          {approach.items?.map((item, i) => (
            <article key={i}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section hidden={focus.enabled === false} className="patak-section patak-wrap">
        <div className="patak-accent-heading patak-section-heading">
          <div>
            <p className="patak-eyebrow">{focus.eyebrow}</p>
            <h2 style={{ whiteSpace: 'pre-line' }}>{focus.title}</h2>
          </div>
        </div>
        <div className="patak-focus-rows">
          {focus.items?.map((item, index) => (
            <Link href={item.url || '#'} key={index}>
              <span className="patak-focus-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ArrowUpRight size={25} />
            </Link>
          ))}
        </div>
      </section>
      <section hidden={founder.enabled === false} className="patak-founder-section">
        <div className="patak-founder-photo">
          {founder.image && (
            <Image
              src={founder.image}
              alt={founder.caption || ''}
              fill
              sizes="(max-width:800px) 100vw, 50vw"
            />
          )}
          <span>{founder.caption}</span>
        </div>
        <div className="patak-founder-copy">
          <p className="patak-eyebrow">{founder.eyebrow}</p>
          <h2>{founder.title}</h2>
          <Paragraphs text={founder.text} />
          <Paragraphs text={founder.detail} />
          <div className="patak-founder-dates">
            {founder.items?.map((item, index) => (
              <div key={index}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          {founder.url && (
            <Link className="patak-text-link" href={founder.url}>
              {founder.button}
              <ArrowUpRight size={19} />
            </Link>
          )}
        </div>
      </section>
      <section hidden={portfolio.enabled === false} className="patak-section patak-wrap">
        <div className="patak-accent-heading patak-section-heading">
          <div>
            <p className="patak-eyebrow">{portfolio.eyebrow}</p>
            <h2>{portfolio.title}</h2>
          </div>
        </div>
        <ProjectSlider projects={projects} />
      </section>
      <Journal content={getSection(copy, 'aboutJournal')} />
    </>
  )
}
export async function ContactPageContent({ copy }: { copy?: Copy }) {
  const { company, contactForm } = await getPatakData()
  const channels = getSection(copy, 'contactChannels'),
    inquiry = getSection(copy, 'contactInquiry'),
    routing = getSection(copy, 'contactRouting'),
    faq = getSection(copy, 'contactFAQ'),
    ending = getSection(copy, 'contactEnding')
  return (
    <>
      <section className="patak-contact-hero">
        <div className="patak-contact-hero-copy">
          <p className="patak-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>Contact
          </p>
          <p className="patak-eyebrow">{copy?.eyebrow}</p>
          <h1 style={{ whiteSpace: 'pre-line' }}>{copy?.heading}</h1>
          <p>{copy?.introduction}</p>
          <div className="patak-contact-actions">
            <a className="patak-button" href="#contact-inquiry">
              {copy?.button}
              <ArrowUpRight size={19} />
            </a>
            <a className="patak-text-link" href={company.telephone}>
              {copy?.secondaryButton}
              <Phone size={19} />
            </a>
          </div>
        </div>
        <div className="patak-contact-hero-photo">
          {copy?.heroImage && (
            <Image
              src={copy.heroImage}
              alt={copy.caption || ''}
              fill
              sizes="(max-width:800px) 100vw, 50vw"
              preload
            />
          )}
          <span>{copy?.caption}</span>
        </div>
      </section>
      <section
        hidden={channels.enabled === false}
        className="patak-section patak-wrap patak-contact-channel-grid"
      >
        <div>
          <p className="patak-eyebrow">{channels.eyebrow}</p>
          <h2 style={{ whiteSpace: 'pre-line' }}>{channels.title}</h2>
          <a className="patak-contact-large-phone" href={company.telephone}>
            {company.phone}
            <ArrowUpRight size={25} />
          </a>
          <p>{channels.text}</p>
        </div>
        <div>
          <p className="patak-eyebrow">{company.officeLabel}</p>
          <h2 style={{ whiteSpace: 'pre-line' }}>{channels.secondaryButton}</h2>
          <address>{company.address}</address>
          <a
            className="patak-text-link"
            href={company.map}
            target="_blank"
            rel="noopener noreferrer"
          >
            {channels.button}
            <MapPin size={19} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p>{channels.detail}</p>
        </div>
      </section>
      <section hidden={channels.enabled === false} className="patak-wrap patak-contact-map-section">
        <LocationMap address={company.address} title={company.officeLabel} />
      </section>
      <section
        hidden={inquiry.enabled === false}
        id="contact-inquiry"
        className="patak-section patak-wrap patak-inquiry-layout"
      >
        <aside className="patak-inquiry-aside">
          <p className="patak-eyebrow">{inquiry.eyebrow}</p>
          <h2>{inquiry.title}</h2>
          <p>{inquiry.text}</p>
          <ol className="patak-inquiry-steps">
            {inquiry.items?.map((item, index) => (
              <li key={index}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.text}
              </li>
            ))}
          </ol>
          {inquiry.url && (
            <Link className="patak-text-link" href={inquiry.url}>
              {inquiry.button}
              <ArrowUpRight size={18} />
            </Link>
          )}
        </aside>
        <ContactForm presentation={contactForm} />
      </section>
      <section hidden={routing.enabled === false} className="patak-contact-routing patak-wrap">
        <p className="patak-eyebrow">{routing.eyebrow}</p>
        <div className="patak-contact-routing-grid">
          {routing.items?.map((item, index) => (
            <Link href={item.url || '#'} key={index}>
              <span>{item.eyebrow}</span>
              <h2 style={{ whiteSpace: 'pre-line' }}>{item.title}</h2>
              <p>{item.text}</p>
              <span className="patak-text-link">
                {item.label}
                <ArrowUpRight size={20} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section
        hidden={faq.enabled === false}
        className="patak-section patak-wrap patak-contact-faq"
      >
        <div>
          <p className="patak-eyebrow">{faq.eyebrow}</p>
          <h2 style={{ whiteSpace: 'pre-line' }}>{faq.title}</h2>
        </div>
        <div>
          {faq.items?.map((item, index) => (
            <details key={index}>
              <summary>
                {item.title}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </section>
      <section hidden={ending.enabled === false} className="patak-contact-ending">
        <div className="patak-wrap">
          <p className="patak-eyebrow">{ending.eyebrow}</p>
          <h2 style={{ whiteSpace: 'pre-line' }}>{ending.title}</h2>
          <a className="patak-button" href={company.telephone}>
            {company.phone}
            <ArrowUpRight size={20} />
          </a>
        </div>
      </section>
    </>
  )
}
