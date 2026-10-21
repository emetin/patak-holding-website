# Patak group ecosystem: CMS, Vercel, CRM, RFID, chatbot and Zoho

Architecture proposal dated October 14, 2026. External integrations, account connections and domain transfers have not been implemented. The price figures below are archived planning references from that date, in USD before tax, not current quotes or guaranteed charges. Recheck official pricing before purchasing services.

## Licensing and branding

Use Payload only as the open-source CMS. The installed software/application is MIT-licensed; retain copyright/license notices in distributed copies. Custom company branding does not require displaying a Powered by Payload label or buying Payload Cloud. Do not remove package/import names or license notices to hide the technology. Other dependency licenses remain applicable. Free CMS licensing does not include hosting, databases or AI inference.

References: https://github.com/payloadcms/payload/blob/main/LICENSE.md and https://payloadcms.com/white-label-cms-admin-panel.

## Application boundaries

| Application | Responsibility |
| --- | --- |
| Globaltex website | globaltexusa.com catalog, products/services, inquiries and any separately migrated commerce flows |
| Patak Textile website | pataktextile.com manufacturing, textiles, B2B content and inquiries |
| Patak Holdings website | patakholding.com property portfolio, residences and leasing inquiries |
| Branded Payload CMS | Brand-scoped content administration, not the financial transaction engine |
| Existing CRM | Contacts, companies, opportunities and operational follow-up |
| Integration API | Forms, RFID events, Zoho synchronization and authorized chatbot tools |

Separate projects under a company Vercel team are a proposed layout. Chatbot and RFID dashboards can be modules rather than separate deployments. Centralizing the current embedded CMS needs a planned data/render migration. Inspect existing CRM/RFID/chatbot languages, databases and persistent connections before assuming Vercel compatibility.

Payload is the content source; CRM owns customer/inquiry operations; Zoho Inventory owns products, stock and logistics; Zoho Books owns accounting. RFID raw events are separate operational data. Residence availability must not be conflated with textile stock counts. Shared staff identity across different root domains needs an explicit authentication flow, brand permissions and organization boundaries. Vercel deployment seats are not CMS staff accounts.

## Database and media

Vercel runs applications; persistent content/operations belong in managed databases. Retain the CMS MongoDB adapter and avoid changing the CRM database without a reason. Separate databases in a small shared cluster may be feasible, while sensitive/high-volume operations require their own sizing.

Blob stores files, not CRM records. Project/catalog imagery is public; customer/staff documents require private storage. Separate stores and keys by project/environment. Authorize direct uploads for large assets. CMS manages references, alternative text and gallery order. Do not rely on temporary public/media storage in production. References: https://vercel.com/docs/storage and https://vercel.com/docs/vercel-blob/usage-and-pricing.

## CRM and leasing

Record inquiries with brand, source page and related project/product/residence, independently of email delivery. Keep a reference, assignee, follow-up date and status. Content editors do not automatically gain customer-data access. A leasing inquiry must not automatically create an accounting customer or invoice; use explicit staff-approved business transitions. Display prices and availability only from confirmed records.

## RFID

Reader → local gateway → HTTPS batch-event API → durable event log → business rule/approval → integration queue → Zoho Inventory.

USB, serial and warehouse-LAN access stays near the hardware. Queue events offline and retry using unique device/company/event identifiers. Repeated EPC reads do not automatically mean new stock movement. Map EPC/serial/SKU to Zoho item_id and validate direction, location and business document.

Reliable HTTPS ingestion is the initial recommendation. Any live WebSocket panel needs current platform-limit verification, reconnection and load testing; no durable state may live only in function memory. Continuous MQTT or hardware services may need a local or continuously running server. Platform reference: https://vercel.com/docs/functions/websockets.

## Chatbot

Visitor → brand chatbot → server API → brand-authorized knowledge/live data → model provider → answer.

CMS supplies public content. Inventory answers use controlled stock/product read models; customer/order data requires authenticated access. Anonymous users cannot read other customers' CRM or Books records. Log authorized actions such as inquiry creation; financial actions require separate permission. Hosting the API does not cover model costs. Existing provider/model/message volume must be assessed; paid Vercel Agent, v0 or Payload AI is not required.

## Zoho integration

Use official OAuth 2.0/APIs directly; Zoho Flow, Zapier, n8n and Zoho CRM subscriptions are not prerequisites. Match organization_id, data center and scopes per company; protect/refresh tokens on the server.

1. Verify read-only customer/product/stock access.
2. Persist SKU, contact_id, item_id and company mappings.
3. Queue approved writes with idempotency/outbox tracking.
4. Receive supported webhooks and reconcile periodically.
5. Expose failed jobs to authorized staff for controlled retry.

Respect any existing Inventory–Books synchronization and choose one write path. Never create the same invoice independently through both products. Textile logistics remain Inventory-led; approved finance operations remain Books-led. Leasing retains its CRM model. Cache, batch and synchronize changes rather than calling Zoho for every visitor or RFID read; limits depend on plan and organization.

References: https://www.zoho.com/inventory/api/v1/oauth/ , https://www.zoho.com/inventory/api/v1/introduction/ , https://www.zoho.com/books/api/v3/introduction/.

## Archived cost assumptions — October 14, 2026

| Item | Historical planning reference |
| --- | --- |
| Payload open-source CMS | $0 license fee |
| Vercel Pro | $20/month with one deployment seat; additional deployment seats $20/month |
| Vercel metered usage | $20 monthly team credit; eligible excess usage charged separately |
| Blob storage component | $0.023/GB-month; operations/delivery and other charges separate |
| Atlas Flex | Approximately $8–30 per cluster/30 days; not automatic CRM/RFID capacity approval |
| Inventory Standard, US | $29/organization/month billed annually |
| Inventory Premium, US | $79/organization/month billed annually |
| Books Standard, US | $20 monthly or $15/month billed annually |

Three websites need not mean three Pro subscriptions; usage aggregates at team level. CMS editor counts differ from deployment seats. Historical Flat Rate CDN assumptions included 1M requests and 1TB at the eligible base tier, with higher tiers and excluded workloads charged differently. Usage credit is not an unlimited allowance or coverage for outside providers.

For eligible usage only, the earlier illustration was $12 usage → $20 Vercel base; $50 usage → $20 + ($50−$20) = $50. CDN tiers, add-ons, database, Zoho, model usage, domains and tax remain separate. 100GB at the historical Blob storage rate is $2.30 for storage alone, not the total media bill; derivatives, operations, delivery and image optimization affect cost.

The earlier low-volume planning allowance was $50–120/month for three sites/CMS/forms, excluding Zoho subscriptions, model usage, dedicated RFID servers, hardware, tax and development. It is not a quote or a $50 ceiling. Existing Zoho subscriptions should not be charged twice. Actual financial organizations, regional contracts, serial/batch requirements and plan eligibility determine the required Zoho setup.

Pricing references to recheck: https://vercel.com/docs/plans/pro-plan , https://vercel.com/docs/pricing/flat-rate-cdn , https://vercel.com/docs/vercel-blob/usage-and-pricing , https://www.mongodb.com/docs/atlas/billing/atlas-flex-costs/ , https://www.zoho.com/us/inventory/pricing/ , https://www.zoho.com/us/books/pricing/.

## Delivery sequence and inputs

Inventory existing websites/URLs/commerce flows and CRM/RFID/chatbot code → brand-scoped CMS with retained licenses → isolated Preview applications/database/media → CRM inquiries and read-only Zoho → approved queued writes → offline/deduplicated RFID ingestion and authorized chatbot → realistic acceptance, budgets/backups and DNS cutover.

DNS changes do not migrate applications or data. Before sizing, obtain Zoho plans/organizations/data center, existing technologies, traffic/media volumes, daily RFID/device counts, chatbot model/message counts and deployment-seat count. Keep credentials in secure environment configuration rather than chat.
