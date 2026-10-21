# Patak Holdings — administration guide

## October 21 content-control and follow-up update

Company settings now includes a Website content and inquiry management map, a default social image, browser icon, journal/search archive wording and homepage-perspectives controls. Page-specific content remains in Pages. The complete audit is `ADMIN-COVERAGE-AUDIT-2026-10-21.md`.

Open a Media file to see Used in website content links for published/latest-draft references. Source URL, creator credit and private rights notes can be recorded there. Project-gallery captions now use Media Caption when supplied, then Alt as fallback; image-kind labels remain visible. Fonts, CSS, source code and generated derivatives are not separate editable content records.

Pages → Little River now controls map query, heading, explanatory caption and visibility. Pages → Baran controls the residence empty-state message and related-article module. Projects → Project story and resources has module visibility switches and editable story/resource labels. Project page sections includes related-article settings.

Independent custom forms now have follow-up in Form submissions: status, owner, follow-up date/time and private notes. Original answers are read-only. Connected contact/leasing submissions still link to their own inquiry for operational follow-up. Dashboard counts cover all three flows. No automatic appointment or reminder is implied.

Forms → Website content additionally controls saved-message heading, pending label, reference label and relevant input/help text. Technical field identities and fixed choice values are protected. Create a custom form and place it in a Form block for an independent questionnaire without coding; do not change native integration identities.

Authenticated REST/GraphQL operations support external data entry within existing schema/permissions. Keep credentials server-side. A bulk spreadsheet importer or new business workflow requires a separate field-mapping task.

Panel: [Administration](http://127.0.0.1:3000/admin)

The website, administration interface, content labels and project documentation use English. Keep new interface text and editorial content in English. Proper names remain unchanged.

## Where to make changes

| Task | Screen |
| --- | --- |
| Home, About us, Contact or Leasing page content | Content → Pages → select a page → Page content |
| Project information, cover, gallery and opening slides | Content → Projects |
| Write or schedule an article | Content → Blog |
| Upload an image or PDF | Content → Media |
| Residence features, availability and price | Leasing → Residences |
| Navigation labels, order and links | Website management → Header / Footer |
| Logo, phone, office address and shared contact section | Website management → Company settings |
| Form text | Forms and inquiries → Forms |
| Submitted answers | Forms and inquiries → Form submissions |
| Status, assignee, follow-up date and notes | Contact inquiries / Leasing inquiries |

## Edit an existing page

### Rich project content

Open Projects → select the project → Project story and resources. Edit the story, approach, photograph, verified facts, highlights, location guide and questions. Film and brochure accepts an MP4/WebM clip or PDF from Media; optional sections stay hidden until populated. The current upload limit is 15 MB per file; use optimized clips. Larger films need a separate streaming workflow. These fields also appear on the dedicated Baran page. Project-related published posts appear automatically below the project presentation.

Home now includes Leasing process, Latest project stories and Visitor questions groups in Page content. About us includes Company and project stories. The latest-story sections read published Blog records; use relatedProject to associate a post with a specific project. Approved client/partner quotes can be added in Company settings; no example testimonials are published.

### Residence detail pages

Open Leasing → Residences and enter a real residence code, its project, features and availability. A URL slug is generated on first save; keep it stable after publication. Residence page contains an optional display name, description, cover, gallery and SEO. The existing floor-plan field accepts an image or PDF. Preview shows drafts to authorized administrators/editors only; Publish creates /residences/your-slug. Published Baran residence cards link to these pages.

Show price controls public rent visibility in both the page and API. A published residence with available/inquire status and a published leasing-enabled parent project accepts an inquiry with that residence preselected. Reserved/leased residences do not show the individual inquiry form. The team still confirms availability and appointments. If a residence has no cover of its own, the parent image is explicitly labeled Project photography. No example unit inventory is created for the business.

Seed verified project stories and new page groups once with node --import=tsx/esm scripts/enrich-content.mts. It backs up existing public content in .local and skips migrated records on later runs.

Open the page by its website name. The internal page name and visible website heading are separate fields. Page content contains the hero followed by expandable section groups in website order. Only sections relevant to that page appear.

Edit headings, descriptions, images, buttons and list items. Turn off Show this section to hide a section. Clearing a text field does not bring back an old hardcoded paragraph. The established design and typography are preserved; this is not a freeform design editor. Built-in section order is fixed. Additional sections can contain text, images, calls to action, archives or custom forms; these extra blocks can be reordered within their area.

Save a draft → check Preview → Publish changes. Versions shows earlier revisions. Unpublish removes a page from public publication.

Homepage project slides and cards come from Projects. Homepage introduction and service text are in Pages → Home. Baran section text is in Pages → Baran Townhouses / Leasing, project photography is in Projects, and residence cards are in Residences. Related content links in the page editor lead to these screens.

## New pages and navigation

Use New page / flexible blocks for a new page. Fill in the name, URL slug, hero, content blocks and SEO. Block order controls the page order. After publishing, add its link in Header or Footer; creating a page does not automatically add it to navigation.

Website menus reflect the lists in Header and Footer. Reordering changes the website order; removed links do not return from a hidden fallback list. Home is editable too. The header button and optional search link have separate controls.

## Forms and follow-up

Forms contains the connected Contact and Baran leasing definitions. Edit their heading, introduction, field labels, submit button and success message. Their technical fields are fixed to keep the submission workflow consistent. Build independent forms with the field editor, then select them in a page Form block.

Answers appear in Form submissions. Open the linked contact or leasing inquiry to manage status, assignee, follow-up date and notes. These are linked views of the same inquiry. Deleting the source inquiry removes its linked submission. An inquiry is not a reservation or a confirmed appointment.

## Blog, media and scheduling

Blog → Create: add title, content, cover, excerpt and SEO. Use the content editor's add menu to insert a media block, upload a file or select it from Media. Supply appropriate alternative text and identify photographs versus renders. Reorder galleries within Projects. Referenced files cannot be deleted directly.

Publish immediately with Publish changes. For scheduling, open the arrow beside it → Schedule publish → Publish → date/time and timezone → Save. Upcoming Events shows the scheduled action. Published At is the displayed article date; setting it alone does not schedule publication.

Local jobs are checked once per minute while the server is running. Overdue work runs after the server resumes. Vercel requires the maintenance cron and CRON_SECRET.

## Permissions and operational limits

- Administrator: content, inquiries, team and settings.
- Content editor: content and publishing; no private inquiry access.
- Leasing team: inquiries and follow-up; cannot publish project content.

Files currently use local storage. Production requires persistent storage, a managed database and backups. Contact and leasing inquiries support team/customer email notifications with per-recipient delivery tracking and maintenance retries. Without SMTP, inquiries remain saved with not-configured status; actual delivery and password-reset emails require separate verification. Paid Payload Cloud is not used.

## October 20 editorial and operational update

Five original English articles were added without replacing the three starter posts. Each new article has a category, brand byline, cover caption, key points, related articles, SEO and a project/inquiry next step. The article page generates reading time and a contents navigation from its headings. All these editorial fields can be edited in Blog. The import command is node --import=tsx/esm scripts/publish-editorial.mts; it preserves existing posts when run again.

About us now includes Company milestones and How we present our work groups in Page content. Existing verified dates are used; no testimonials or metrics were invented. Gallery lightboxes use Media alternative text and classify photography, renders and concepts.

Baran residence cards support a public All residences / Accepting inquiries filter. Only prices explicitly enabled with Show price are passed to the public cards. With no verified residence records, the page offers a preferences inquiry rather than fictitious inventory. Leasing forms accept an optional viewing format and timing notes; these appear on the linked private inquiry and Form submission. They are preferences, not confirmed bookings.

Contact delivery details are in the collapsed Email delivery group. Maintenance retries at most five contact and five leasing notifications per invocation. Configure CONTACT_NOTIFY_EMAIL separately if required; it falls back to LEASING_NOTIFY_EMAIL and then developer@globaltexusa.com. Password reset uses the same SMTP adapter and still needs a real delivery test.

Content migration: node --import=tsx/esm scripts/migrate-cms-ux.mts. It backs up content in .local and preserves migrated records on later runs. English page-name migration: node --import=tsx/esm scripts/migrate-admin-english.mts. It translates only names created by the earlier setup. Form connection/backfill: node --import=tsx/esm scripts/connect-cms.mts.

## Newsletter subscriptions

The footer includes an optional fourth newsletter column. Edit its heading, description, labels, consent and success message in Website management > Footer > Newsletter column. Disable it there to stop public sign-ups.

Subscribers appear in Forms and inquiries > Newsletter subscribers. Administrators and leasing staff can view records and change the subscription status. The original email and consent evidence remain read-only in the panel. Public access to subscriber records is blocked. Duplicate sign-ups do not create another record or automatically reactivate an unsubscribed address.

This feature collects subscriptions only; it does not send campaigns. Connect an email campaign provider and its unsubscribe workflow before starting newsletter delivery, and exclude all unsubscribed records from recipient lists.
