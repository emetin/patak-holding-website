import { mongooseAdapter } from '@payloadcms/db-mongodb'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { Projects } from './collections/Projects'
import { Units } from './collections/Units'
import { LeasingRequests, RequestLimits } from './collections/LeasingRequests'
import { SiteSettings } from './globals/SiteSettings'
import { ContactRequests } from './collections/ContactRequests'
import { NewsletterSubscribers } from './collections/NewsletterSubscribers'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { hasRole } from './access/roles'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

if (process.env.VERCEL_ENV === 'production' && !process.env.BLOB_READ_WRITE_TOKEN)
  throw new Error('Production media storage requires BLOB_READ_WRITE_TOKEN.')

export default buildConfig({
  i18n: { fallbackLanguage: 'en' },
  upload: { limits: { fileSize: 15 * 1024 * 1024 }, abortOnLimit: true },
  admin: {
    dashboard: { widgets: [], defaultLayout: [] },
    meta: {
      titleSuffix: ' | Patak Holdings',
      icons: [{ rel: 'icon', url: '/brand/patak-official-icon.png', type: 'image/png' }],
    },
    components: {
      beforeNavLinks: ['@/components/AdminQuickLinks'],
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeLogin: ['@/components/BeforeLogin'],
      views: { dashboard: { Component: '@/components/AdminDashboard' } },
      graphics: {
        Logo: '@/components/AdminBrand#AdminLogo',
        Icon: '@/components/AdminBrand#AdminIcon',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: mongooseAdapter({
    url: process.env.DATABASE_URL,
  }),
  collections: [
    Pages,
    Posts,
    Media,
    Categories,
    Users,
    Projects,
    Units,
    LeasingRequests,
    ContactRequests,
    NewsletterSubscribers,
    RequestLimits,
  ],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [Header, Footer, SiteSettings],
  plugins: [
    ...plugins,
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN,
      collections: { media: { prefix: 'patak' } },
      clientUploads: true,
      addRandomSuffix: true,
      alwaysInsertFields: true,
    }),
  ],
  email:
    process.env.SMTP_HOST &&
    process.env.SMTP_FROM_ADDRESS &&
    (process.env.VERCEL_ENV !== 'preview' || process.env.PREVIEW_EMAIL_RECIPIENT)
      ? nodemailerAdapter({
          defaultFromAddress: process.env.SMTP_FROM_ADDRESS,
          defaultFromName: 'Patak Holdings',
          skipVerify: true,
          overrideRecipientAddress:
            process.env.VERCEL_ENV === 'preview' ? process.env.PREVIEW_EMAIL_RECIPIENT : undefined,
          transportOptions: {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_PORT === '465',
            auth:
              process.env.SMTP_USER && process.env.SMTP_PASSWORD
                ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
                : undefined,
          },
        })
      : undefined,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    autoRun:
      process.env.NODE_ENV === 'development' && !process.env.VERCEL
        ? [{ cron: '* * * * *', allQueues: true, limit: 20 }]
        : [],
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (hasRole(req.user, ['admin'])) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
