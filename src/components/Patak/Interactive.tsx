'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { projects as defaultProjects, type PatakProject } from '@/content/patak'
import { projectStatusLabel } from '@/content/projectStatus'

export function HeroCarousel({ projects = defaultProjects }: { projects?: PatakProject[] }) {
  const configured = projects
    .filter((project) => project.featured && project.heroTitle)
    .map((project) => ({
      image: project.image,
      label: `${projectStatusLabel(project.status)} / ${project.type} / ${project.location}`,
      title: project.heroTitle!,
      description: project.heroDescription || project.description,
      href: project.href,
      action:
        project.slug === 'baran-townhouses' ? 'Explore Baran Townhouses' : 'Discover the project',
      position: '50% 65%',
    }))
  const slides = configured.length
    ? configured
    : projects.length
      ? projects.slice(0, 3).map((project) => ({
          image: project.image,
          label: `${projectStatusLabel(project.status)} / ${project.location}`,
          title: project.name,
          description: project.description,
          href: project.href,
          action: 'Discover the project',
          position: 'center',
        }))
      : []
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const slide = slides[index % Math.max(slides.length, 1)]
  useEffect(() => {
    if (
      !playing ||
      slides.length < 2 ||
      focused ||
      hovered ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length)
    }, 8000)
    return () => window.clearInterval(timer)
  }, [playing, focused, hovered, slides.length])
  function move(direction: number) {
    setPlaying(false)
    setIndex((current) => (current + direction + slides.length) % slides.length)
  }
  if (!slide)
    return (
      <section className="patak-page-heading patak-wrap">
        <h1>Patak Holdings</h1>
        <p>Our project portfolio is being updated.</p>
      </section>
    )
  return (
    <section
      className="patak-photo-hero"
      aria-label="Featured projects"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      {slides.map((item, position) => (
        <div
          key={item.image}
          className={`patak-hero-frame ${position === index ? 'is-active' : ''}`}
          aria-hidden={position !== index}
        >
          <Image
            src={item.image}
            alt={item.title.replaceAll('\n', ' ')}
            fill
            sizes="100vw"
            preload={position === 0}
            loading={position === 0 ? undefined : 'lazy'}
            style={{ objectPosition: item.position }}
          />
        </div>
      ))}
      <div className="patak-photo-shade" />
      <div className="patak-wrap patak-hero-content">
        <div className="patak-accent-heading">
          <div key={index} className="patak-slide-copy">
            <p className="patak-eyebrow">{slide.label}</p>
            <h1>
              {slide.title.split('\n').map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h1>
            <p>{slide.description}</p>
            <Link className="patak-button" href={slide.href}>
              {slide.action}
              <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
        <div className="patak-hero-controls">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          <button
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
          </button>
        </div>
      </div>
      <div className="patak-slide-index" aria-label={`Slide ${index + 1} of ${slides.length}`}>
        <strong>0{index + 1}</strong>
        <span />
        <small>0{slides.length}</small>
      </div>
      <div className="patak-hero-bottom">
        <a href="#selected-projects" aria-label="Scroll to selected projects">
          <ArrowDown size={22} />
        </a>
        <div className="patak-slide-dots">
          {slides.map((item, position) => (
            <button
              key={item.image}
              aria-label={`Show slide ${position + 1}`}
              aria-pressed={position === index}
              onClick={() => {
                setPlaying(false)
                setIndex(position)
              }}
            />
          ))}
        </div>
        <span>Construction · Real estate · Leasing</span>
      </div>
    </section>
  )
}

export function ProjectCard({
  project,
  sizes = '(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 33vw',
}: {
  project: PatakProject
  sizes?: string
}) {
  return (
    <Link className="patak-project-card" href={project.href}>
      <Image src={project.image} alt={project.name} fill sizes={sizes} />
      <div className="patak-card-shade" />
      <span className="patak-card-status">
        {project.leasing
          ? `${projectStatusLabel(project.status)} · Leasing`
          : projectStatusLabel(project.status)}
      </span>
      <div className="patak-card-caption">
        <p>{project.location}</p>
        <h3>{project.name}</h3>
        <span className="patak-card-description">{project.description}</span>
      </div>
      <span className="patak-card-arrow" aria-hidden="true">
        <ArrowUpRight size={22} />
      </span>
    </Link>
  )
}

export function ProjectSlider({ projects = defaultProjects }: { projects?: PatakProject[] }) {
  const track = useRef<HTMLDivElement>(null)
  return (
    <>
      <div className="patak-project-track" ref={track}>
        {projects.map((project) => (
          <div className="patak-project-slide" key={project.slug}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <div className="patak-track-controls">
        <div>
          <button
            aria-label="Previous projects"
            onClick={() =>
              track.current?.scrollBy({
                left: -(track.current?.clientWidth || 400) * 0.72,
                behavior: 'smooth',
              })
            }
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next projects"
            onClick={() =>
              track.current?.scrollBy({
                left: (track.current?.clientWidth || 400) * 0.72,
                behavior: 'smooth',
              })
            }
          >
            <ArrowRight />
          </button>
        </div>
        <Link className="patak-text-link" href="/our-projects">
          View all projects <ArrowUpRight size={19} />
        </Link>
      </div>
    </>
  )
}

const filters = ['All projects', 'Completed', 'Leasing', 'Concept & prototype'] as const
export function ProjectExplorer({
  initial = 'All projects',
  projects = defaultProjects,
}: {
  initial?: (typeof filters)[number]
  projects?: PatakProject[]
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>(initial)
  const visible = projects.filter(
    (project) =>
      filter === 'All projects' ||
      (filter === 'Leasing' ? project.leasing : project.status === filter),
  )
  return (
    <>
      <div className="patak-filters" aria-label="Filter projects">
        {filters.map((item) => (
          <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
            <span className="patak-filter-label">
              {item === 'Concept & prototype' ? 'Concept' : item}
            </span>
            <span className="patak-filter-count">
              {
                projects.filter(
                  (project) =>
                    item === 'All projects' ||
                    (item === 'Leasing' ? project.leasing : project.status === item),
                ).length
              }
            </span>
          </button>
        ))}
      </div>
      <p className="patak-result-count" role="status">
        {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>
      <div
        className="patak-project-grid"
        data-tail={visible.length % 3}
        data-single={visible.length === 1}
      >
        {visible.map((project, index) => {
          const tail = visible.length % 3
          const wide =
            (tail === 2 && index >= visible.length - 2) ||
            (tail === 1 && index >= visible.length - 4)
          const tabletFull = visible.length % 2 === 1 && index === visible.length - 1
          return (
            <ProjectCard
              project={project}
              key={project.slug}
              sizes={`(max-width: 650px) 100vw, (max-width: 1000px) ${tabletFull ? '100vw' : '50vw'}, ${visible.length === 1 ? '100vw' : wide ? '50vw' : '33vw'}`}
            />
          )
        })}
      </div>
    </>
  )
}

export function ProjectGallery({
  images,
  name,
  captions,
}: {
  images: string[]
  name: string
  captions?: string[]
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal()
    if (selected === null && dialog.current?.open) dialog.current?.close()
  }, [selected])
  function close() {
    dialog.current?.close()
    setSelected(null)
    trigger.current?.focus()
  }
  return (
    <>
      <div className="patak-gallery">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={(event) => {
              trigger.current = event.currentTarget
              setSelected(index)
            }}
            aria-label={`Open ${name} image ${index + 1}`}
          >
            <Image
              src={image}
              alt={
                captions?.[index] ||
                `${name} — ${index === 0 ? 'main view' : `project view ${index + 1}`}`
              }
              fill
              sizes="(max-width: 650px) 100vw, 50vw"
            />
            <span>
              View image <ArrowUpRight size={18} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="patak-lightbox"
        aria-label={`${name} gallery`}
        onCancel={(event) => {
          event.preventDefault()
          close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        onKeyDown={(event) => {
          if (selected === null) return
          if (event.key === 'ArrowRight') setSelected((selected + 1) % images.length)
          if (event.key === 'ArrowLeft') setSelected((selected - 1 + images.length) % images.length)
        }}
      >
        <button className="patak-lightbox-close" onClick={close} aria-label="Close gallery">
          <X />
        </button>
        {selected !== null && (
          <>
            <div className="patak-lightbox-image">
              <Image
                src={images[selected]}
                alt={captions?.[selected] || `${name} — image ${selected + 1}`}
                fill
                sizes="95vw"
              />
            </div>
            {captions?.[selected] && <p className="patak-lightbox-caption">{captions[selected]}</p>}
            <div className="patak-lightbox-controls">
              <button
                aria-label="Previous image"
                onClick={() => setSelected((selected - 1 + images.length) % images.length)}
              >
                <ArrowLeft />
              </button>
              <span>
                {selected + 1} / {images.length}
              </span>
              <button
                aria-label="Next image"
                onClick={() => setSelected((selected + 1) % images.length)}
              >
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
