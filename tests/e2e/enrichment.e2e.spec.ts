import { test, expect } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { randomUUID } from 'node:crypto'
import { login } from '../helpers/login'
import { resetLocalRequestLimits } from '../helpers/requestLimits'

test('a project PDF is uploaded, published and protected while referenced', async ({
  page,
  browser,
}) => {
  test.setTimeout(90000)
  if (process.env.SMTP_HOST || process.env.VERCEL_ENV === 'production')
    throw new Error('Local QA only')
  const payload = await getPayload({ config })
  const marker = `qa-resource-${randomUUID()}`
  const credentials = { email: `${marker}@example.invalid`, password: randomUUID() }
  const admin = await payload.create({
    collection: 'users',
    data: { ...credentials, role: 'admin', name: 'Resource QA' },
  })
  let projectId: string | undefined, mediaId: string | undefined
  const visitor = await browser.newContext()
  try {
    await login({ page, user: credentials })
    const baran = (
      await (
        await page.request.get('/api/projects?where[slug][equals]=baran-townhouses&depth=0')
      ).json()
    ).docs[0]
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 100 100] /Contents 4 0 R >>',
      '<< /Length 0 >>\nstream\n\nendstream',
    ]
    let pdf = '%PDF-1.4\n'
    const offsets = [0]
    objects.forEach((object, i) => {
      offsets.push(Buffer.byteLength(pdf))
      pdf += `${i + 1} 0 obj\n${object}\nendobj\n`
    })
    const start = Buffer.byteLength(pdf)
    pdf += `xref\n0 5\n0000000000 65535 f \n${offsets
      .slice(1)
      .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
      .join('')}trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`
    const uploaded = await page.request.post('/api/media', {
      multipart: {
        file: { name: `${marker}.pdf`, mimeType: 'application/pdf', buffer: Buffer.from(pdf) },
        _payload: JSON.stringify({ alt: 'Temporary QA brochure', kind: 'brochure' }),
      },
    })
    expect(uploaded.ok()).toBe(true)
    const file = (await uploaded.json()).doc
    mediaId = file.id
    const created = await page.request.post('/api/projects', {
      data: {
        name: 'QA resource project',
        slug: marker,
        location: 'QA',
        type: 'Commercial',
        status: 'Completed',
        description: 'Temporary resource verification.',
        cover: baran.cover,
        experience: { brochure: file.id },
        _status: 'published',
      },
    })
    expect(created.ok()).toBe(true)
    const project = (await created.json()).doc
    projectId = project.id
    const site = await visitor.newPage()
    await site.goto(`/projects/${marker}`)
    const link = site.getByRole('link', { name: /Project brochure/ })
    await expect(link).toHaveAttribute('href', file.url)
    const download = await visitor.request.get(file.url)
    expect(download.status()).toBe(200)
    expect(download.headers()['content-type']).toContain('application/pdf')
    expect((await page.request.delete(`/api/media/${file.id}`)).status()).toBe(409)
    expect(
      (
        await page.request.patch(`/api/projects/${project.id}`, {
          data: { experience: { video: file.id } },
        })
      ).status(),
    ).toBe(400)
  } finally {
    if (projectId) expect((await page.request.delete(`/api/projects/${projectId}`)).ok()).toBe(true)
    if (mediaId) expect((await page.request.delete(`/api/media/${mediaId}`)).ok()).toBe(true)
    await payload.delete({ collection: 'users', id: admin.id })
    await visitor.close()
  }
})

test('enriched projects and residence publishing, private rent and linked inquiries work', async ({
  page,
  browser,
}) => {
  test.setTimeout(150000)
  if (process.env.SMTP_HOST || process.env.VERCEL_ENV === 'production')
    throw new Error('Local QA without SMTP only')
  const payload = await getPayload({ config })
  await resetLocalRequestLimits(payload)
  const marker = `qa-enrichment-${randomUUID()}`
  const credentials = { email: `${marker}@example.invalid`, password: randomUUID() }
  const user = await payload.create({
    collection: 'users',
    data: { ...credentials, role: 'admin', name: 'Enrichment QA' },
  })
  let unitId: string | undefined
  const visitor = await browser.newContext()
  const site = await visitor.newPage()
  try {
    await login({ page, user: credentials })
    const baran = (
      await (
        await page.request.get('/api/projects?where[slug][equals]=baran-townhouses&depth=0')
      ).json()
    ).docs[0]
    await page.goto(`/admin/collections/projects/${baran.id}`)
    await expect(page.getByText('Project story and resources', { exact: true })).toBeVisible()
    await site.goto('/baran-townhouses')
    await expect(
      site.getByRole('heading', { name: 'Five homes. A more personal scale.' }),
    ).toBeVisible()
    await expect(site.getByLabel('Verified project facts')).toContainText('Bedrooms per home')
    await site.locator('.patak-experience-story').scrollIntoViewIfNeeded()
    await site
      .locator('.patak-experience-story')
      .screenshot({ path: 'review/enriched-project-story.png', animations: 'disabled' })
    await site.screenshot({
      path: 'review/enriched-baran.png',
      fullPage: true,
      animations: 'disabled',
    })
    await site.goto('/')
    await expect(site.locator('.patak-question-list')).toHaveCSS('display', 'block')
    await expect(
      site.getByRole('heading', { name: 'Projects. Progress. Perspective.' }),
    ).toBeVisible()
    await expect(
      site.getByRole('heading', { name: 'Share your preferences', exact: true }),
    ).toBeVisible()
    await site.screenshot({
      path: 'review/enriched-home.png',
      fullPage: true,
      animations: 'disabled',
    })
    await site.goto('/projects/lavender-dome-hotel')
    await expect(
      site.getByRole('heading', { name: 'A hospitality idea taking shape.' }),
    ).toBeVisible()
    await expect(site.getByRole('button', { name: /book/i })).toHaveCount(0)
    const created = await page.request.post('/api/units', {
      data: {
        code: marker,
        project: baran.id,
        availability: 'inquire',
        bedrooms: 3,
        bathrooms: 2,
        carSpaces: 2,
        title: 'QA residence',
        description: 'Temporary verification residence. Not a real listing.',
        monthlyRent: 918273,
        showPrice: false,
        features: [{ text: 'Temporary verified fixture feature' }],
        _status: 'draft',
      },
    })
    expect(created.ok()).toBe(true)
    const unit = (await created.json()).doc
    unitId = unit.id
    expect(unit.slug).toBe(marker)
    expect((await visitor.request.get(`/residences/${unit.slug}`)).status()).toBe(404)
    const preview = await page.request.get(
      `/next/preview?path=/residences/${unit.slug}&previewSecret=${process.env.PREVIEW_SECRET}`,
      { maxRedirects: 0 },
    )
    expect(preview.status()).toBe(307)
    await page.goto(`/residences/${unit.slug}`)
    await expect(page.getByRole('heading', { name: 'Draft residence preview.' })).toBeVisible()
    expect(
      (await page.request.patch(`/api/units/${unit.id}`, { data: { _status: 'published' } })).ok(),
    ).toBe(true)
    await site.goto(`/residences/${unit.slug}`)
    await expect(site.getByRole('heading', { level: 1 })).toHaveText('QA residence')
    await expect(site.locator('body')).not.toContainText('918273')
    await expect(site.getByText('Project photography', { exact: false }).first()).toBeVisible()
    expect(
      (await (await visitor.request.get(`/api/units/${unit.id}`)).json()).monthlyRent,
    ).toBeUndefined()
    const form = site.getByRole('form', { name: 'Leasing inquiry form' })
    await expect(form.getByLabel('Residence preference')).toHaveValue(unit.id)
    await form.getByLabel('Full name').fill('Enrichment QA')
    await form.getByLabel('Email address').fill(credentials.email)
    await form.getByRole('button', { name: /Send|Submit/i }).click()
    await expect(site.getByRole('status')).toContainText('Your request has been saved.')
    const inquiry = (
      await (
        await page.request.get(
          `/api/leasing-requests?where[email][equals]=${credentials.email}&depth=0`,
        )
      ).json()
    ).docs[0]
    expect(inquiry.unit).toBe(unit.id)
    expect(inquiry.project).toBe(baran.id)
    expect(
      (
        await page.request.patch(`/api/units/${unit.id}`, { data: { availability: 'reserved' } })
      ).ok(),
    ).toBe(true)
    await site.reload()
    await expect(site.getByRole('form', { name: 'Leasing inquiry form' })).toHaveCount(0)
    expect((await visitor.request.get('/pages-sitemap.xml')).status()).toBe(200)
    await site.setViewportSize({ width: 390, height: 844 })
    await site.goto('/')
    expect(await site.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await site.screenshot({
      path: 'review/enriched-home-mobile.png',
      fullPage: true,
      animations: 'disabled',
    })
  } finally {
    await payload.delete({
      collection: 'leasing-requests',
      where: { email: { equals: credentials.email } },
    })
    if (unitId) expect((await page.request.delete(`/api/units/${unitId}`)).ok()).toBe(true)
    await payload.delete({ collection: 'users', id: user.id })
    await visitor.close()
  }
})
