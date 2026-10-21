# Patak Holdings — local development

Based on the official Payload website template v3.90.2:
https://github.com/payloadcms/payload/tree/v3.90.2/templates/website

Source commit: 6254c3bf561a205223849a6497d7dae824d4e81b
Personal fork: https://github.com/emetin/payload

## Run

Open PowerShell in this application folder:

~~~powershell
pnpm install
pnpm dev
~~~

Website: http://127.0.0.1:3000
Administration: http://127.0.0.1:3000/admin

Create the first administrator through the setup screen. The initial run downloads the official MongoDB binary. Local MongoDB binds to 127.0.0.1:27018. Data is in .local/mongodb, binaries in .local/mongodb-binaries, and uploaded media in public/media. Stop with Ctrl+C. Do not start a second development process against the same data directory. Local MongoDB is for development, not production storage.

The local .env contains unique development secrets and is ignored by Git, as are database and uploaded media files. .env.example contains placeholders only. For external MongoDB, set DATABASE_URL and use pnpm dev:external. Build and start require an available database.

The neighboring payload-upstream checkout is a sparse source reference with fork/upstream remotes. This patak-website directory is the independent application with pinned versions and its own repository. Deploy the application repository rather than the Payload core monorepo.

## Checks

~~~powershell
pnpm exec tsc --noEmit
pnpm lint
pnpm test:int
$env:PLAYWRIGHT_CHANNEL = 'chrome'
pnpm test:e2e --workers=1
~~~

Use msedge instead of chrome if required by the installed browser. Browser tests run against the existing local server and create then remove their own QA records. Use a local database without SMTP, never production. On Windows, localhost may resolve to a different IPv6 listener; prefer 127.0.0.1.

Build separately while the development server is running:

~~~powershell
$env:NEXT_BUILD_DIR = '.next-build'
pnpm build
Remove-Item Env:NEXT_BUILD_DIR
~~~

Do not set NEXT_BUILD_DIR for normal production builds/start; they use .next. Set NEXT_PUBLIC_SERVER_URL to the deployment URL. SMTP is implemented but needs real credentials before delivery or password reset can be verified.

## CMS setup

pnpm import:patak imports projects, corporate pages, project media and three starter posts without overwriting existing records. pnpm generate:types generates both types and the import map. The content-field migration is scripts/migrate-cms-ux.mts; English internal names are handled by scripts/migrate-admin-english.mts. Connected form backfill is scripts/connect-cms.mts.

Add real residence codes, features, plans and availability through Residences. Do not invent prices or availability. Leasing inquiries are submitted on /baran-townhouses and tracked in the panel. Without SMTP, notification status is not-configured while the inquiry remains saved.

All project interfaces and documentation use English. See ADMIN-GUIDE.md for content ownership and everyday editing. Production requires separate managed MongoDB, persistent media, secrets, email verification and backups; follow DEPLOYMENT.md before changing DNS.
