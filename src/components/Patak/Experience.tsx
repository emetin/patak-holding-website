import Image from 'next/image'
import { ArrowUpRight, Download } from 'lucide-react'
import type { Experience } from '@/content/cms/experience'

const Paragraphs = ({ text }: { text?: string | null }) => (
  <>
    {text
      ?.split(/\n\s*\n/)
      .filter(Boolean)
      .map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
  </>
)

export function ProjectExperience({ content }: { content?: Experience }) {
  if (!content) return null
  return (
    <>
      {content.visibility?.story !== false && (content.story || content.introduction) && (
        <section id="project-story" className="patak-section patak-wrap patak-experience-story">
          <div>
            <p className="patak-eyebrow">{content.storyEyebrow ?? 'The project / A closer look'}</p>
            <h2>{content.heading}</h2>
            <p className="patak-lead">{content.introduction}</p>
          </div>
          <div className="patak-experience-body">
            <Paragraphs text={content.story} />
            {content.approach && (
              <>
                <h3>{content.approachHeading || 'Our approach'}</h3>
                <Paragraphs text={content.approach} />
              </>
            )}
          </div>
          {content.image && (
            <div className="patak-experience-photo">
              <Image
                src={content.image}
                alt={content.heading || 'Project detail'}
                fill
                sizes="(max-width: 1400px) 100vw, 1220px"
              />
            </div>
          )}
        </section>
      )}
      {content.visibility?.facts !== false && !!content.facts?.length && (
        <section aria-label="Verified project facts" className="patak-wrap patak-experience-facts">
          <dl>
            {content.facts.map((fact, i) => (
              <div key={i}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {content.visibility?.highlights !== false && !!content.highlights?.length && (
        <section className="patak-section patak-wrap">
          <p className="patak-eyebrow">{content.highlightsHeading ?? 'Project highlights'}</p>
          <div className="patak-experience-highlights">
            {content.highlights.map((item, i) => (
              <article key={i}>
                <span className="patak-eyebrow">{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      {content.visibility?.resources !== false && (content.video || content.brochure) && (
        <section
          id="project-resources"
          className="patak-section patak-wrap patak-experience-resources"
        >
          <div>
            <p className="patak-eyebrow">Explore in detail</p>
            <h2 style={{ whiteSpace: 'pre-line' }}>
              {content.resourcesHeading ?? 'See the spaces.\nKeep the details.'}
            </h2>
            {content.brochure && (
              <a
                className="patak-text-link"
                href={content.brochure}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={20} /> {content.brochureLabel ?? 'Project brochure · PDF'}{' '}
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
          {content.video && (
            <figure>
              <video
                controls
                playsInline
                preload="none"
                poster={content.image}
                aria-label="Project film"
              >
                <source src={content.video} />
                Your browser does not support this video.{' '}
                <a href={content.video}>Open project film</a>
              </video>
              {content.videoCaption && <figcaption>{content.videoCaption}</figcaption>}
            </figure>
          )}
        </section>
      )}
      {content.visibility?.location !== false &&
        (content.locationText || content.places?.length) && (
          <section className="patak-section patak-wrap patak-two-columns">
            <div>
              <p className="patak-eyebrow">{content.locationEyebrow ?? 'Location & connections'}</p>
              <h2>{content.locationHeading || 'A sense of place.'}</h2>
            </div>
            <div>
              <Paragraphs text={content.locationText} />
              {content.places?.map((place, i) => (
                <article className="patak-experience-place" key={i}>
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      {content.visibility?.faq !== false && !!content.faq?.length && (
        <section className="patak-section patak-wrap patak-two-columns">
          <div>
            <p className="patak-eyebrow">{content.faqEyebrow ?? 'Before you inquire'}</p>
            <h2 style={{ whiteSpace: 'pre-line' }}>
              {content.faqHeading ?? 'Your questions.\nClear answers.'}
            </h2>
          </div>
          <div className="patak-contact-faq patak-question-list">
            {content.faq.map((item, i) => (
              <details key={i}>
                <summary>{item.question}</summary>
                <Paragraphs text={item.answer} />
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
