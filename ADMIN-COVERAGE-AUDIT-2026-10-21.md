# Website to Admin Coverage Audit

Date: October 21, 2026. Scope: the current local website, CMS schema, content/media relationships and inquiry management. No production deployment was performed.

## Result

The website's business content has corresponding CMS records. The audit found and completed missing controls for the Little River map, project-related journal modules, project-story visibility and labels, journal/search archive presentation, homepage perspectives, the residence empty state, default social imagery and the browser icon. It also added private follow-up for independent custom forms and a media-reference viewer.

This is a structured content system, not a visual editor for every pixel or source file. New content/pages/projects/articles/forms can be added without code using supported fields and blocks. Fonts, CSS, React components, HTTP routes, validation rules and status-code behavior remain developer-managed. Routine interface words such as filter labels, keyboard instructions, fixed option values and error messages are application UI rather than independently editable business content. Existing designed-module order is fixed; additional flexible blocks can be reordered.

## 1. Every current page and its editing location

| Public page / route | Admin record | What can be managed |
| --- | --- | --- |
| `/` | Pages → Home; Projects; Company settings | Opening project slides, headline/intro, all named homepage sections, images, card captions, links and module visibility; perspectives and shared contact |
| `/who-we-are`, `/about-us` | Respective Pages records | Hero, company story, figures, timeline, approach, business areas, founder, project showcase, Little River teaser and articles |
| `/our-companies` | Pages → Our companies | Heading and each company's name/text/link through company items |
| `/our-projects` | Pages + Projects | Page heading/intro; project records, covers, status, filters' underlying data and display order |
| `/completed-projects` | Pages + Projects | Page heading/intro and the records matching completed status |
| `/under-construction-projects` | Pages + Projects | Concepts/future-project page wording and relevant project records |
| `/baran-townhouses` | Pages → Baran; Projects → Baran; Residences; Forms → Website / Baran Townhouses leasing | Page modules, project cover/story/gallery, separately labeled interior imagery, residence data, map and inquiry wording |
| `/little-river` | Pages → Little River | Title/intro, proposal images, captions/credits/source links, narrative, highlights, references, map query/title/caption and visibility |
| `/contactus` | Pages → Contact; Company settings; Forms → Website / Contact | Hero, channels, map address, inquiry introduction, routing links, FAQs, closing section and form presentation |
| `/projects/[project]` | Projects | Project facts, cover/gallery, status, story, resource files, location guide, FAQs and related articles; add project records without adding code routes |
| `/residences/[residence]` | Residences | Publish real unit information, cover/gallery, plan/PDF, features, availability, optional advertised rent and SEO |
| `/posts` | Company settings → Journal archive page; Blog | Archive title, introduction, breadcrumb, reading link, empty message and SEO; articles are separate records |
| `/posts/page/[pageNumber]` | Same archive settings and Blog | Shared visible archive presentation and data-driven pagination; page-number semantics remain code |
| `/posts/[slug]` | Blog + Categories | Article body, cover, excerpt, captions, byline, categories, key points, related project/posts and SEO |
| `/search` | Company settings → Search page; Blog search index | Heading, placeholder, empty message and SEO title; search results derive from indexed content |
| New independent page | Pages → New page / flexible blocks | Hero, rich content, image/file media blocks, calls to action, archives, custom forms and SEO; add its menu link in Header/Footer |
| 404 / API / preview / sitemap / authentication routes | System templates and configuration | These are application endpoints, not editorial pages; user data is managed through the collections/globals listed above |

## 2. Designed module register

The Pages schema currently defines 35 named page-section groups. Each group has a `Show this section` control and content-appropriate fields. The renderer and schema were inspected together, rather than assuming a visible admin field guarantees a website connection.

| Page family | Page-section keys |
| --- | --- |
| Homepage | `homePortfolio`, `homeIntro`, `homeLeasing`, `littleRiverFeature`, `homeJourney`, `homeServices`, `homeJournal`, `homeQuestions` |
| About pages | `aboutStory`, `aboutFacts`, `aboutTimeline`, `aboutApproach`, `aboutFocus`, `founder`, `aboutPortfolio`, `littleRiverFeature`, `aboutJournal` |
| Contact | `contactChannels`, `contactInquiry`, `contactRouting`, `contactFAQ`, `contactEnding` |
| Group companies | `companies` |
| Baran | `baranFacts`, `baranOverview`, `baranGallery`, `baranDesign`, `baranUnits`, `baranLeasing`, `baranLocation`, `baranInquiry`, `baranJournal` |
| Little River | `littleRiverOverview`, `littleRiverHighlights`, `littleRiverSources`, `littleRiverMap` |

Project records additionally contain `overview`, `gallery`, `location`, `related` and `journal` section controls. Project story/resources provides separate visibility switches for story, facts, highlights, film/brochure, location guide and FAQs. Their labels and business text are editable. File modules appear only when an appropriate file is selected.

Automatically populated modules have another record as their source: homepage slides/cards use Projects, residence lists use Residences, journal cards use Blog, statistics can derive from project status, and shared contact uses Company settings. Creating fictitious duplicate page fields for these would make editing less reliable.

## 3. Every active image/file path and its administration

The live-library audit found **34 Media records; all 34 file URLs returned HTTP 200**. **29 records have current page/project/post/residence/global references**, including latest drafts. Five records have no current references: `rail-corridor.webp`, `business-district.webp`, `baran-roof.webp`, `baran-aerial.webp` and `baran-front.webp`. They were retained as older assets, not deleted; historical revisions may still need them.

The file-by-file record is `.local/admin-coverage-audit.json`: filename, type, alternative-text presence, source key, HTTP result and content locations. It contains no customer inquiry data or credentials.

| Asset role | Editing location | Connection |
| --- | --- | --- |
| Shared logo | Company settings → Company logo | Header and footer |
| Browser icon | Company settings → Browser icon | Root metadata; current icon now has a Media record |
| Default social image | Company settings → Default social sharing image | Default metadata; individual page/article SEO images can override it |
| Opening slides and project-card covers | Projects → Cover + featured/order/slide wording | Homepage and project listings |
| Large story image | Projects → Project story and resources → Story photograph | Project story presentation |
| Project galleries | Projects → Photo gallery | Ordered gallery/lightbox; Media caption is used when present, with alt text as fallback and image-kind labeling |
| Baran original interior renders | Pages → Baran → Interior design imagery | Separate design-image gallery |
| Page heroes and section images | Pages → Hero / relevant section | Designed page presentation |
| Homepage process/business-card images | Pages → Home → Leasing process / Business areas → Items | Nested image and caption fields now resolve Media URLs correctly |
| Little River renders and credits | Pages → Little River; homepage/about teaser | Section images, visible captions and source links |
| Residence photos and floor plans | Residences → Cover / Gallery / Floor plan | Unit cards, detail page and plan link |
| Films / PDF brochures | Projects → Project story and resources | Optional player and brochure link |
| Article covers and inline media | Blog → Cover / body / SEO | Article, archive and related-story views |
| New independent image/file block | Pages → Additional sections or flexible blocks | Select a Media record in a supported block |

Each Media detail now displays **Used in website content** with links to referencing records. This was verified in the signed-in admin UI: the browser icon correctly reported its Company settings reference. Published and latest draft records are checked. Referenced-file deletion protection remains active.

Media also has source/reference URL, creator credit and private rights notes. These are asset-management fields; a visible source/caption on a particular page is controlled in that page/module. Project association, kind, alt text, folders and normal file management remain available.

Optimized derivatives are generated from a Media record and do not need separate manual admin records. Source photographs retained under static project folders, original downloads, code snapshots and local backups are not additional live editorial objects. Fonts, bundled icons, CSS and build files remain source-managed. Never upload private applicant documents to this public Media collection.

## 4. Forms, review and follow-up

| Flow | Form definition | Answers | Operational follow-up |
| --- | --- | --- | --- |
| Contact | Forms → Website / Contact | Linked Form submission | Contact inquiries: reference, status, assignee, follow-up date, private notes and delivery state |
| Baran/residence leasing | Forms → Website / Baran Townhouses leasing | Linked Form submission | Leasing inquiries: project/unit, viewing/move-in preferences, status, assignee, follow-up date, private notes and delivery timestamps/retry state |
| Independent custom form | Forms → Create; place a Form block on a page | Form submissions | **Custom form follow-up**: new/contacted/closed, assignee, date/time and private notes |

Connected native field identities/option values remain fixed so validation and inquiry processing stay consistent. Their headings, introduction, labels, button, success/pending wording, hints and privacy wording are editable in Forms. To add a different questionnaire without code, create an independent custom form and choose its fields, then place it in a page Form block. A new native business workflow or new validated system field requires an intentional code/schema change.

Original submitted answers are read-only. Staff follow-up is stored separately. Visitors cannot assign themselves a staff status or private note. Editors cannot read or update private submissions. Linked contact/leasing submissions remain followed up in their source inquiry to avoid two conflicting status records. Custom forms use the form-builder delivery flow; native contact/leasing retry behavior must not be assumed for every custom form.

The dashboard now shows leasing follow-ups due, contact follow-ups due and a separate custom-form follow-up count. Dates/counters support staff review; they do not promise automatic reminders or confirmed appointments.

## 5. Data entry and external integrations

Non-developers can add/edit supported business records through the panel. Authorized external systems can use the existing Payload REST/GraphQL APIs for the same collections and globals, subject to the same roles and field protections. Keep credentials server-side and use an appropriate role; do not expose admin credentials in website JavaScript.

New records still require valid schema values and referenced Media/project/form IDs. Adding a navigation link is separate from publishing a page. Publication/draft and optional price controls remain significant. This work does not install an Excel/CSV importer, CRM connector or arbitrary public data-ingestion endpoint; those require a defined source-to-field mapping if requested.

## 6. Verification

- TypeScript, full lint and the production build passed, including the final caption/search refinements; the production build generated 36 static pages.
- All 17 integration tests passed together across 4 test files. The 3 new tests cover independent-form private follow-up/answer preservation/access denial, native inquiry linkage, and nested-media serialization/disabled-module preservation.
- Signed-in dashboard and Company settings were inspected in the browser. The content-management map, social image, icon, journal/perspective controls and media-reference viewer rendered.
- A clearly labeled temporary custom form/submission was created. Its follow-up note was saved in the real admin UI and survived a reload; original submitted data remained disabled. The two temporary records were then removed. No customer records were changed and no actual email was sent.
- Media URL/reference audit completed with no failed file responses.

Real SMTP delivery, deployed storage persistence and production access remain separate release checks. This audit is not a claim that every hardcoded interface word is editable, that the full visual layout can be rearranged freely, or that every future integration already exists.

## 7. Where the added controls live

1. **Company settings:** content-management map, default social image, browser icon, journal/search page text and homepage perspectives.
2. **Pages:** Little River map, Baran residence empty state and related-article section controls; existing page modules and flexible blocks.
3. **Projects:** module visibility, editable story/resource labels and related-article controls.
4. **Media:** usage references and provenance/rights fields; gallery captions now have an actual rendering connection.
5. **Forms:** additional success/pending/hint wording.
6. **Form submissions:** private independent-form follow-up while preserving original answers.

`scripts/complete-admin-coverage.mts` applies missing content fields additively and backs up affected local content before writing. `ADMIN-GUIDE.md` includes the daily-use instructions.
