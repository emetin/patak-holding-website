# Patak Holdings development and release roadmap

Updated October 15, 2026. This roadmap separates implemented local work from production/account verification. Stages are delivery order, not calendar commitments. The website, admin interface and project documentation use English.

## Current local delivery

### Content enrichment

Project stories, approach, verified facts, highlights, location text and project FAQs are populated from existing confirmed information. Optional film/PDF resources, approved perspectives and a genuine-photo residence gallery can be managed in the CMS. Home has a leasing guide, current project articles and visitor questions; About and project pages link to published editorial content. Residences have dedicated public URLs, authorized draft preview, hidden-price protection and residence-selected inquiries. No unit codes, prices, availability, quotes, exact neighborhood travel times or operating-hotel claims were invented. Final photographs, films, brochures, residence inventory and approved testimonials remain business inputs.

| Area | Implemented | Remaining |
| --- | --- | --- |
| Design | Approved large-image layout, carousel, project filters/gallery, mobile navigation, consistent forms/blog | Final business photography and visual review |
| CMS | Connected Pages/sections, Projects, Residences, Media, Blog, Forms, inquiries, Header/Footer and Company settings | Operational team onboarding |
| Content | Five projects, nine corporate pages, three starter posts; completed/concept labels | Verified residence codes, plans, availability and optional prices |
| Media | Blob adapter, authorized upload, alternative text, folders, classification, WebP derivatives, metadata stripping, protected deletion | Real Blob account, large-file and redeploy/persistence tests |
| Leasing | Validated inquiry form, persistent rate limit, idempotency, references, follow-up, notification state/retry | SMTP configuration and actual delivery |
| Contact | Private inquiry storage, connected submissions, follow-up and retryable notifications | Real SMTP delivery verification |
| Publishing | Drafts, versions, preview, scheduled publication, local runner and authenticated maintenance cron | Verify production cron |
| Hosting | Preview noindex, environment example, production build | Separate databases/stores, backups/restore, Vercel deployment and DNS |

Leasing notifications target developer@globaltexusa.com. Without SMTP, inquiries remain saved and notifications show not-configured. No reservations, confirmed appointments, private documents or payments are collected by the initial inquiry workflow.

## 1. Preserve and extend the approved design

Keep the restored layout and apply only approved palette/typography adjustments. Standardize header, hero, project cards, filters, galleries, residence cards, forms and blog cards. Preserve responsive crops, spacing, keyboard access, readable contrast and reduced-motion support. Validate 360–430px mobile, tablet and wide desktop layouts. Photography and project discovery remain primary; group companies and journal are secondary navigation content.

## 2. Usable, connected content administration

Pages contains page-specific hero and section content; Projects contains project information, cover/gallery and opening slides; Residences contains unit data; Company settings contains shared details and contact content. Header/Footer mirror the displayed navigation lists completely. Clearing text or removing links must not revive a code fallback. Keep the dashboard concise with clear English labels and expandable guidance. ADMIN-GUIDE.md defines each editing location.

Preserve drafts, revisions and preview access. Imports must be repeatable without duplicating records or overwriting intentional editor changes. Enforce administrator/editor/leasing permissions at the API, not only by hiding controls. Baran/Denizli completion is separate from residence availability. Lavender stays Concept & prototype.

## 3. Persistent media

Use the official Payload Vercel Blob adapter initially. Test representative large files and derivatives, not just upload success. Vercel function payload limits make authorized direct uploads relevant; image processing still has runtime/resource constraints. Keep public project imagery separate from private documents. Do not add applicant documents to public Media. Confirm storage and CMS consistency after deletion and redeploy, and back up files separately from database records.

If future media volume justifies an alternative, assess Cloudflare R2 through the appropriate S3 adapter for the Node/Vercel runtime. That is a future evaluation, not a new service requirement. References: https://payloadcms.com/docs/upload/storage-adapters and https://vercel.com/docs/errors/function_payload_too_large.

## 4. Leasing operations

Initial flow: inspect project/residence → submit contact preferences → validate and save → reference number → optional customer/team mail → staff follow-up. Mail failure must not lose the inquiry. Prevent duplicate requests and retry partial delivery safely. States are New, Contacted, Viewing planned, Application, Completed and Cancelled. Manage assignee, notes and follow-up date privately.

Next: business-confirmed inventory, plans, availability and optional advertised prices. A viewing request is not a confirmed appointment. Only add a private portal, documents, approval workflow, contracts or payments when the business defines and requests those operations.

## 5. Blog and publishing

Use the existing Posts/Blog model rather than introducing another CMS. Retain project-led imagery, readable articles, captions, related projects and SEO. Drafts, revisions, preview and schedule publishing are implemented. Verify production job execution. Publish only confirmed facts; no invented rent, availability, amenities or opening dates. Label concept imagery clearly.

## 6. Quality and release checks

Run relevant type/lint/build, API/permission and browser regressions for each change. Check publishing/cache behavior, private data, missing media, duplicates, mail failures, invalid URLs, canonicals/sitemaps and mobile interactions. Keep personal data and secrets out of logs. Test rollback and database/media restore. Current evidence and limits are in CMS-TEST-REPORT.md.

## 7. Production sequence

Deploy the independent Next.js + Payload application, with /admin and APIs in the same project initially. Retain MongoDB unless a separate migration is justified. Use managed production storage and database, isolated Preview resources and secrets, restricted Preview mail, cost monitoring and verified backups. Keep database and function regions close. Never use the local MongoDB launcher as production infrastructure.

Complete Preview content/media/form/mail/cron checks before Production and DNS changes. See DEPLOYMENT.md. Do not promise a fixed $50 total; ecosystem costs depend on actual services and load. CRM, RFID, chatbot and Zoho are separate integration phases described in ECOSYSTEM-ARCHITECTURE.md.

## Business inputs still needed

October 20 delivery: five complete English articles are published with categories, reading time, contents navigation, related articles and project/inquiry links. About pages gained verified milestones and approach sections. Residence cards gained inquiry filtering and viewing preferences now travel to private inquiries/submissions. Contact notifications gained the same save-first, partial-delivery/retry approach as leasing. Real media, verified unit inventory and SMTP credentials/delivery remain external business/account inputs.

- Staff accounts and operational ownership.
- Five actual unit codes, confirmed plans/features and current availability.
- Whether prices are public or supplied on inquiry.
- Final project photography and verified exact project addresses.
- Hosting/storage account ownership and operating budget.

Do not guess missing business data. Store credentials in environment configuration, not chat. Current language decision: English throughout; no Turkish interface or second-language version is requested.
