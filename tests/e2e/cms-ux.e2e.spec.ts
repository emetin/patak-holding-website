import { test, expect } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { randomUUID } from 'node:crypto'
import { login } from '../helpers/login'

test('page sections, images and both menus match the CMS and restore after verification', async ({
  page,
  browser,
}) => {
  test.setTimeout(180000)
  if (process.env.VERCEL_ENV === 'production') throw new Error('Local QA only')
  const payload = await getPayload({ config })
  const marker = `qa-ux-${randomUUID()}`
  const credentials = { email: `${marker}@example.invalid`, password: randomUUID() }
  const user = await payload.create({
    collection: 'users',
    data: { ...credentials, role: 'admin', name: 'Panel QA' },
  })
  const visitor = await browser.newContext()
  const site = await visitor.newPage()
  const restore: Array<() => Promise<unknown>> = []
  try {
    await login({ page, user: credentials })
    await expect(page.getByRole('region', { name: 'Patak management overview' })).toBeVisible()
    await page.screenshot({ path: 'review/cms-simple-dashboard.png', fullPage: true })
    const pages = (await (await page.request.get('/api/pages?limit=100&depth=0')).json()).docs
    const contact = pages.find((doc: { slug: string }) => doc.slug === 'contactus')
    const home = pages.find((doc: { slug: string }) => doc.slug === 'home')
    expect(contact.title).toBe('Contact')
    expect(home.title).toBe('Home')
    expect(contact.sections.contactFAQ.items.length).toBeGreaterThan(0)
    const updateContact = async (data: unknown) => {
      expect((await page.request.patch(`/api/pages/${contact.id}`, { data })).ok()).toBe(true)
    }
    restore.push(() =>
      updateContact({
        sections: contact.sections,
        websiteContent: contact.websiteContent,
        _status: contact._status,
      }),
    )
    await page.goto(`/admin/collections/pages/${contact.id}`)
    await page.getByRole('button', { name: 'Page content', exact: true }).click()
    await expect(
      page.getByText('This screen controls the content of the website page.', { exact: true }),
    ).toBeVisible()
    await expect(page.getByText('Frequently asked questions', { exact: true })).toBeVisible()
    await expect(page.getByText('Company introduction', { exact: true })).toHaveCount(0)
    await page.screenshot({ path: 'review/cms-contact-editor.png', fullPage: true })
    await updateContact({
      sections: {
        ...contact.sections,
        contactFAQ: { ...contact.sections.contactFAQ, title: marker },
      },
      _status: 'published',
    })
    await site.goto('/contactus')
    await expect(site.getByRole('heading', { name: marker, exact: true })).toBeVisible()
    await updateContact({ sections: { contactFAQ: { enabled: false } }, _status: 'published' })
    await site.reload()
    await expect(site.getByRole('heading', { name: marker, exact: true })).toBeHidden()
    await updateContact({
      sections: { contactFAQ: { enabled: true, title: '' } },
      _status: 'published',
    })
    await site.reload()
    await expect(site.getByText('A few useful', { exact: false })).toHaveCount(0)
    const media = (await (await page.request.get('/api/media?limit=1')).json()).docs[0]
    await updateContact({ websiteContent: { heroImage: media.id }, _status: 'published' })
    await site.reload()
    const hero = site.locator('.patak-contact-hero-photo img').first()
    await expect(hero).toBeVisible()
    expect(await hero.getAttribute('src')).toContain(
      encodeURIComponent(media.filename).split('.')[0],
    )
    for (const slug of ['header', 'footer']) {
      const original = await (await page.request.get(`/api/globals/${slug}?depth=0`)).json()
      const update = async (data: unknown) => {
        expect((await page.request.post(`/api/globals/${slug}`, { data })).ok()).toBe(true)
      }
      restore.push(() => update({ navItems: original.navItems }))
      await update({ navItems: [{ link: { type: 'custom', url: '/', label: marker } }] })
      await site.reload()
      await expect(
        site.locator(slug).getByRole('link', { name: marker, exact: true }),
      ).toHaveAttribute('href', '/')
      await update({ navItems: [] })
      await site.reload()
      const navigation =
        slug === 'header'
          ? site.getByRole('navigation', { name: 'Main navigation' })
          : site.locator('footer nav')
      await expect(navigation.getByRole('link')).toHaveCount(0)
    }
  } finally {
    for (const action of restore.reverse()) await action()
    await payload.delete({ collection: 'users', id: user.id })
    await visitor.close()
  }
})
