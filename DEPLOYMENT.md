# Vercel deployment and operations

Updated October 15, 2026. Local validation is complete for the documented workflows; no production account deployment or paid resource provisioning has been performed.

## Environment separation

Use separate Preview and Production MongoDB databases, Blob stores/tokens, Payload secrets, preview secrets and cron secrets. Never connect a Preview token to production media. NEXT_PUBLIC_SERVER_URL must match each environment. Preview responses use noindex; the automatic Vercel preview domain is supported by form-origin checks.

| Variable | Purpose |
| --- | --- |
| DATABASE_URL | Managed MongoDB connection; no local memory server in production |
| PAYLOAD_SECRET | Strong server-only secret unique to the environment |
| NEXT_PUBLIC_SERVER_URL | HTTPS application URL without a trailing slash |
| PREVIEW_SECRET | Authorized draft preview |
| BLOB_READ_WRITE_TOKEN | Public project-media store for this environment |
| SMTP_HOST / SMTP_PORT | Existing company provider; 587 STARTTLS or 465 TLS |
| SMTP_USER / SMTP_PASSWORD | Server-side mail credentials |
| SMTP_FROM_ADDRESS | Verified sender |
| LEASING_NOTIFY_EMAIL | developer@globaltexusa.com |
| PREVIEW_EMAIL_RECIPIENT | Test destination for all Preview mail; sending is disabled if missing |
| CRON_SECRET | Strong bearer secret for maintenance cron |

Never commit secrets or expose them with NEXT_PUBLIC. Production startup requires a Blob token, preventing reliance on temporary Vercel disks. Development without a token uses public/media. Public Media must not contain private applicant documents.

## Deployment sequence

1. Use the Next.js preset, pnpm install --frozen-lockfile and pnpm build. Leave NEXT_BUILD_DIR unset in production. Match the runtime to installed Next/Payload requirements.
2. Import content into the separate Preview database from an administration terminal using the intended environment and pnpm import:patak. Do not run imports on every build. Run content/form migrations as needed; preserve editor changes.
3. Create the first administrator at /admin; administrators create subsequent users. Assign explicit roles to legacy trusted users without a role field.
4. Add business-confirmed residence codes, features, plans and availability. Unknown availability stays inquire. Prices with showPrice off are excluded from public API responses too.
5. Transfer media files and relationships together; copying local database records alone does not transfer their files. Validate the target database and storage tokens before imports.
6. Complete Preview acceptance, backup/restore checks and budget controls before Production and DNS cutover.

## Jobs, notifications and abuse controls

vercel.json invokes /api/maintenance every minute and requires CRON_SECRET. The route runs due publication jobs, removes stale spam/processing locks and retries at most ten saved pending/failed leasing notifications per invocation. Local jobs run once per minute while the development server is available. Verify actual Vercel cron execution separately.

Initial contact and leasing notification delivery is attempted after saving the inquiry when SMTP is configured. Team and customer delivery timestamps are tracked separately, so a successful recipient is not retried after a partial failure. Maintenance processes at most five contact and five leasing notifications per invocation. SMTP delivery and database updates are not one transaction; a crash can rarely cause repeated mail. Leasing inquiries are deduplicated using an idempotency key. CONTACT_NOTIFY_EMAIL sets the contact team recipient; it falls back to LEASING_NOTIFY_EMAIL and then developer@globaltexusa.com. Real delivery still requires provider verification.

Rate limiting allows five new requests per IP in a 15-minute window. Raw IPs are not stored; a server-secret hash is used. Vercel uses x-real-ip, consistent with https://github.com/vercel/vercel/blob/main/packages/functions/src/headers.ts. Local tests use a shared development key. Reassess the trusted-proxy boundary if hosting changes.

## Production acceptance

- Upload small and representative large media, inspect derivatives, reorder galleries, verify referenced-delete protection and confirm persistence after redeploy.
- Verify real team/customer leasing email, password reset, Preview recipient routing and provider bounce/delivery logs.
- Confirm five residence records and all contact details with the business. Inquiries are not reservations or confirmed appointments.
- Define database and media backup policies and restore into a separate test environment. Deployment rollback does not replace data backups.
- Monitor Vercel errors/usage, notification failures and budget alerts. The ecosystem has no guaranteed $50 ceiling; see ECOSYSTEM-ARCHITECTURE.md.
- Preserve English throughout website content, administration and documentation.

Customer portals, private documents, contracts, payments, RFID, CRM and Zoho integrations are separate stages. No live domain has been changed by this work.
