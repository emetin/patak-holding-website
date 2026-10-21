# CMS acceptance and regression report

Environment: local http://127.0.0.1:3000 with local MongoDB. Updated October 15, 2026. No production domain was published or modified.

## Established acceptance coverage

The previous implementation passed 36 distinct browser scenarios across their latest successful suites: 20 frontend, four basic administration, four role/operations, four connected-CMS/scheduling, three publishing acceptance and one section/menu mapping scenario. Eleven integration tests also passed. These are historical coverage counts, not a claim that every suite runs after every copy-only change.

Coverage includes real page/project/post/form creation, saving, publishing, editing, previews, version restoration, flexible blocks and heroes, media uploads/derivatives, protected deletion, navigation changes, custom and connected submissions, inquiry follow-up and scheduling. Tests use unique synthetic records, restore edited content and remove their own fixtures. They are restricted to local environments without real SMTP.

## CMS mapping

Designed-page text, lists and supported imagery are in Pages → Page content. Only relevant sections appear, in website order. Section visibility can be toggled; empty text remains empty. Header/Footer lists are the complete navigation sources, including Home. Shared company data is separate. Initial migration handling for automatically empty arrays was corrected and retested. Earlier synthetic headings and story text were removed.

Connected Contact/Leasing forms use stable definitions and source-linked private Form submissions. Duplicate mirroring is prevented by sourceKey. Deleting a source inquiry removes its linked answer; standalone deletion or fabricated native submissions is restricted. Editors cannot read private answers. Native field structure remains fixed; independent forms use the field builder and Form blocks.

Scheduled publication was tested before and after due time, through the protected runner and through the local automatic runner without a manual trigger. The schedule drawer and Upcoming Events were inspected. Local development revalidation tolerates only known development context limitations; production errors are not silently ignored.

## English-only correction

All custom administration navigation, collection labels, fields, descriptions, guidance, status explanations and generated page names now use English. Existing known setup names are translated with a backed-up, repeatable migration; URLs, SEO, publication state and editorial sections are preserved. Test selectors follow the English labels. Proper company and country names remain unchanged.

After this correction, all 13 affected browser scenarios passed: administration, role/operations, connected forms and scheduling, and page-section/menu mapping. TypeScript, ESLint and the separate .next-build production build passed (30 pages). Independent audits found no connected-CMS or publishing QA fixtures remaining, and confirmed restored globals.

## Project and residence enrichment acceptance

The enrichment delivery passed 27 browser scenarios across their latest successful relevant suites: 20 frontend, two leasing/journal, three CMS publishing, and two new enrichment scenarios. Eleven integration tests passed. Initial publishing failures caused by an ambiguous Content selector and a development-server restart were corrected/retested; the publishing suite passed on the stable server.

New coverage verifies populated project stories/facts, homepage leasing guidance and articles, mobile overflow, authorized draft residence preview, public draft 404, hidden rent in both HTML and API, a preselected residence inquiry saved against the correct project/unit, and removal of the individual form after reservation. A valid QA PDF was uploaded, linked on a published project, served as application/pdf, protected from deletion while referenced, and rejected when assigned as a video. Temporary project, media, residence, user and inquiry records are removed after testing. No real project or unit data is deleted.

Project films and optional approved perspectives have CMS/render support but no business film or quote was supplied; actual film playback and production storage are not claimed as verified. Real residence codes, plans, pricing and availability must be supplied by the business.

TypeScript, ESLint and the separate production build passed after fixture cleanup (30 prerendered pages plus the dynamic residence route). The enrichment audit reported zero remaining QA users, projects, residences, media or inquiries.

## October 20 editorial and operations acceptance

Five original English articles (496–557 words each, excluding summaries) were published; the three starter articles were preserved. Public article pages expose five content sections, working internal links, key points, cover captions, reading time and related project/reading actions. Re-running the publication script preserves existing editorial records.

Relevant acceptance suites passed 28 distinct browser scenarios across their latest successful runs: 20 frontend, four contact/map/mobile, two leasing/journal and two editorial/residence/viewing scenarios. The two new tests were rerun after correcting an arbitrary word-count threshold and scoping the success-message locator to distinguish it from the residence result counter. Fourteen integration tests passed, including simulated contact partial-delivery failure/retry, Preview mail suppression and viewing preference validation. No real emails were sent by tests.

The new residence test creates two labeled temporary records, filters out the reserved record, verifies hidden rent, submits a requested remote viewing and checks the linked private inquiry and Form submission. It removes its own users, inquiries and residences afterwards. Actual customer photos, business-approved residence inventory and real SMTP delivery are not substituted by fixtures.

TypeScript, ESLint and the separate production build passed after the final reading-card adjustment (35 prerendered pages). Both new browser scenarios passed again after that adjustment.

## Operational limits

Local success does not verify real SMTP delivery/password reset, production Blob persistence, large-file behavior on the deployment, production cron or backup restoration. Private portals, contracts, payments and external CRM/Zoho/RFID integrations are not implemented. Designed pages retain a fixed layout rather than a freeform design editor.

Independent fixture checks: scripts/check-cms-qa.mts and scripts/audit-connected-cms.mts. Current daily-use instructions: ADMIN-GUIDE.md. Production acceptance: DEPLOYMENT.md.
