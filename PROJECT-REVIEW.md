# Technical review and verification

Next.js 16.3.3 / Payload 3.90.2. Updated October 15, 2026.

## Implemented locally

- Approved photography-led design: full-screen carousel, large project cards, portfolio filters, mobile navigation and keyboard-accessible galleries. Blog, forms and corporate pages share the design language.
- Projects, Pages, Media, Residences, Blog, connected Forms, private Contact/Leasing inquiries and shared settings are connected to the website. Designed pages preserve their layout; additional pages use flexible blocks.
- Five projects, nine corporate pages and three starter posts were imported without overwriting existing records. Baran and Denizli are completed; Lavender remains a concept/prototype. Unit codes, availability and prices are not invented.
- Form validation, origin checks, honeypots, persistent atomic rate limits, leasing idempotency, references, assignment, follow-up dates and notes are implemented. Inquiries remain saved when email fails.
- Contact/leasing SMTP delivery, per-recipient timestamps and maintenance retries are implemented. The default team recipient is developer@globaltexusa.com. Real SMTP delivery is not verified. Both inquiry types remain saved when delivery is unavailable or fails.
- Administrator/editor/leasing permissions are enforced by the API. Drafts and private inquiries are restricted; role changes require an administrator. Hidden prices are excluded from public APIs.
- Branded administration retains MIT notices and uses no paid Payload Cloud service. English is used throughout the interface, project content labels and documentation.
- Vercel Blob adapter, authorized uploads, folders, alternative text, media type, WebP derivatives, metadata removal and referenced-file deletion protection are implemented. Production persistence still requires account-level verification.
- Preview noindex, Preview email routing, cron authentication and production storage-token checks are implemented.
- Page sections and complete Header/Footer navigation are editable in the CMS. Clearing a field does not restore hardcoded marketing text. Section visibility can be toggled without changing the approved layout.

## Fixed issues

Fixed ESLint flat-configuration cycles, React effect/ref and theme typing issues; branding/metadata/canonical errors; malformed sitemap URLs and duplicates; media URL joining and image permissions; pagination; repeated slug decoding; obsolete browser redirect; Windows build scripts and IPv6 localhost test addressing.

Designed CMS routes no longer switch to the old generic template. Draft preview checks identity and role. Publishing and slug changes invalidate relevant pages and lists. Sitemaps include published CMS records; sample fallbacks are disabled after import. Invalid percent-encoded URLs receive an early 404 through the application proxy without patching Next.js.

Fixed generic-form default value handling, connected-submission deduplication and deletion consistency, a local scheduled-job cache-context issue, and a leasing status write conflict when SMTP is absent. The first section-content migration now handles Payload's automatically empty arrays correctly and records a migration version to preserve later intentional deletions.

## Verification and remaining work

See CMS-TEST-REPORT.md for current test results and ADMIN-GUIDE.md for editing instructions. Tests create unique local fixtures and remove their own records; existing users are preserved. Real SMTP, Blob persistence/large-file behavior, production backups/restore, deployment and DNS still require configured accounts. Final photography and verified unit information come from the business.

The brand palette is Corporate Green #176B3A, Deep Navy #173F60, Warm White #F7F8F5 and Sage #DCE8DE, with locally hosted Manrope/Inter fonts. Preserve the restored approved layouts; do not reintroduce the rejected broad redesign. Maps use the verified Miami office address or an explicitly labeled city view where exact project addresses are unconfirmed. Hotel concepts do not imply an operating location or booking service.
