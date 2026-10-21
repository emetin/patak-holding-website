import 'dotenv/config'
import fs from 'node:fs/promises'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../src/payload.config.ts'
import { sections, projectSections } from '../src/content/cms/sections.ts'

const payload = await getPayload({ config })
try {
  const context = { disableRevalidate: true }
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const pages = (await payload.find({ collection: 'pages', depth: 0, pagination: false })).docs
  const projects = (await payload.find({ collection: 'projects', depth: 0, pagination: false }))
    .docs
  const forms = (
    await payload.find({
      collection: 'forms',
      depth: 0,
      pagination: false,
      where: { integration: { in: ['contact', 'leasing'] } },
    })
  ).docs
  await fs.mkdir('.local', { recursive: true })
  await fs.writeFile(
    `.local/admin-coverage-before-${Date.now()}.json`,
    JSON.stringify({ pages, projects, forms, settings }, null, 2),
  )
  for (const page of pages) {
    const updated = { ...page.sections }
    let changed = false
    if (
      page.slug === 'baran-townhouses' &&
      updated.baranUnits &&
      updated.baranUnits.detail == null
    ) {
      updated.baranUnits = {
        ...sections.baranUnits.seed,
        ...updated.baranUnits,
        detail: sections.baranUnits.seed.detail,
        text: sections.baranUnits.seed.text,
        secondaryButton: sections.baranUnits.seed.secondaryButton,
        button: sections.baranUnits.seed.button,
        url: sections.baranUnits.seed.url,
      }
      changed = true
    }
    for (const key of ['littleRiverMap', 'baranJournal']) {
      const definition = sections[key]
      const old = updated[key as keyof typeof updated]
      if (definition.routes.includes(page.slug || '') && !old?.title && old?.enabled !== false) {
        Object.assign(updated, { [key]: { enabled: true, ...definition.seed } })
        changed = true
      }
    }
    if (changed) {
      await payload.update({
        collection: 'pages',
        id: page.id,
        context,
        data: { sections: updated },
      })
      console.log(`Added module controls: pages/${page.slug}`)
    }
  }
  for (const project of projects)
    if (!project.content?.journal?.title && project.content?.journal?.enabled !== false) {
      await payload.update({
        collection: 'projects',
        id: project.id,
        context,
        data: {
          content: {
            ...project.content,
            journal: { enabled: true, ...projectSections.journal.seed },
          },
        },
      })
      console.log(`Added related-article controls: projects/${project.slug}`)
    }
  for (const form of forms) {
    const old = form.websiteContent
    const leasing = form.integration === 'leasing'
    const defaults = {
      successHeading: leasing ? 'Your request has been saved.' : 'Your inquiry has been saved.',
      savingLabel: leasing ? 'Saving your request…' : 'Saving your inquiry…',
      referenceLabel: 'Reference',
      optionalLabel: 'Optional',
      viewingHelp: 'Optional · our team will confirm arrangements',
      viewingPlaceholder: 'For example, weekday afternoons',
      messagePlaceholder: leasing
        ? ''
        : 'Tell us about the project or opportunity you have in mind.',
    }
    // Additive migration: the marker prevents later editor changes being overwritten.
    if (form.websiteContent?.managementVersion === 1) continue
    await payload.update({
      collection: 'forms',
      id: form.id,
      context,
      data: {
        websiteContent: {
          ...defaults,
          ...old,
          successHeading: leasing
            ? 'Your request has been saved.'
            : (old?.successHeading ?? defaults.successHeading),
          savingLabel: leasing
            ? 'Saving your request…'
            : (old?.savingLabel ?? defaults.savingLabel),
          managementVersion: 1,
        },
      },
    })
    console.log(`Added form wording controls: ${form.integration}`)
  }
  const shared: { favicon?: string; socialImage?: string } = {}
  if (!settings.socialImage) {
    const image = (
      await payload.find({
        collection: 'media',
        depth: 0,
        limit: 1,
        where: { sourceKey: { equals: '/projects/updated-2026/baran-hero.webp' } },
      })
    ).docs[0]
    if (image) shared.socialImage = image.id
  }
  if (!settings.favicon) {
    let icon = (
      await payload.find({
        collection: 'media',
        depth: 0,
        limit: 1,
        where: { sourceKey: { equals: 'brand:browser-icon' } },
      })
    ).docs[0]
    if (!icon) {
      await sharp('public/favicon.svg').resize(96, 96).png().toFile('.local/browser-icon.png')
      icon = await payload.create({
        collection: 'media',
        context,
        filePath: '.local/browser-icon.png',
        data: {
          sourceKey: 'brand:browser-icon',
          kind: 'brand',
          alt: 'Patak Holdings browser icon',
        },
      })
    }
    shared.favicon = icon.id
  }
  if (Object.keys(shared).length)
    await payload.updateGlobal({ slug: 'site-settings', context, data: shared })
} finally {
  await payload.destroy()
}
process.exit(0)
