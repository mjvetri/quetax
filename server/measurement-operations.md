# QUETAX conversion measurement

## Staging verification, 3 December 2026 IST

The QUETAX Website Pixel received page_viewed, whatsapp_click, email_click and contact_form_whatsapp_handoff in the account Event Stream from a local staging build. Page Viewed is linked to the existing clicks campaign. The three custom actions were checked in the raw stream. They need individual reporting definitions if campaign-level reports should include them. QA traffic used the normal SDK stream and may appear in analytics. Treat it as test traffic.

Consent denial produced zero Pixel requests. After consent, the official SDK posted events to the collection endpoint and received HTTP 202. After withdrawal, an email click produced zero additional Pixel requests. A separate browser regression check blocked the form popup and verified that the form stayed editable and queued no handoff event. Allowing the popup queued one event. A WhatsApp handoff records a draft opening. A received lead requires an inbound message or an accepted backend submission.

## Private CRM worker

Use the existing authenticated CRM worker with Node 22.13 or newer and its private persistent SQLite database, or port these transactions to the backend's existing database. Keep lead details and database files in that backend. GitHub Pages serves the frontend only.

1. Initialize the tables with initializeCrmBridge(db). Give verified CRM or signed provider callbacks permission to call recordOutcome. Do not expose it directly as a public form endpoint.
2. Pass opaque leadKey and transitionKey values, original timestampMs, source, the recorded measurementConsent and the verified outcome. For web origins pass sourceUrl. Pass an eligible click's oppref only if it was retained with consent and belongs to that lead. Use an actual inbound enquiry, confirmed booking ID, first qualifying stage change or settled payment reference for the corresponding transition. Supply confirmed minor currency units and ISO currency for payments. Internal record IDs must contain no contact details.
3. pendingTasks(db) returns internal work for the owner. Send a notification through the existing private mail transport using the task event_id as its idempotency key, then call finishTask(db, event_id) on confirmed acceptance. Restrict links to authenticated CRM records. The bridge queues qualification review, consultation preparation, follow-up and onboarding work. The sales owner or a trusted CRM rule records an actual qualification before emitting lead_qualified. Customer-facing follow-ups require separate contact permission.
4. Store OPENAI_ADS_PIXEL_ID and OPENAI_ADS_CONVERSIONS_KEY in the worker environment using the hosting secret store. Run one deliverPending worker per database, passing hasCurrentConsent from the authoritative CRM. The default validates without creating events. After staging validation, production sending requires explicit release approval. Use a stable send identity on retry. Invoke withdrawMeasurement when consent is withdrawn. Use outcomeReport(db, startMs, endMs) for internal transition counts, open tasks and API acceptance. Reconcile against Ads Manager separately for attribution.
5. Register the authenticated callback and sender schedule on the actual host. Confirm the notification inbox, booking provider, qualification rule and the event that QUETAX uses for a confirmed customer. No scheduled mail or delivery job is installed by this branch.

Private deployment, source-scoped CAPI validation, customer notifications, live production website verification and backend-to-Ads attribution are pending.
