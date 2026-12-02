// Server-only bridge for authenticated CRM/provider callbacks. The CRM keeps contact details.
import { randomUUID } from 'node:crypto';
import { conversionEvent, sendConversion } from './openai-conversions.mjs';

const work = new Map([
  ['enquiry_received', 'notify_owner_and_review_enquiry'],
  ['consultation_booked', 'prepare_consultation'],
  ['lead_qualified', 'assign_sales_follow_up'],
  ['payment_confirmed', 'start_client_onboarding'],
]);

export function initializeCrmBridge(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS quetax_outcomes (
      outcome TEXT NOT NULL, transition_key TEXT NOT NULL, lead_key TEXT NOT NULL,
      event_id TEXT NOT NULL UNIQUE, occurred_ms INTEGER NOT NULL,
      task TEXT NOT NULL, task_done INTEGER NOT NULL DEFAULT 0,
      payload TEXT, sent_ms INTEGER,
      PRIMARY KEY (outcome, transition_key)
    );
    CREATE INDEX IF NOT EXISTS quetax_lead ON quetax_outcomes(lead_key);
  `);
}

function opaqueKey(value) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(value)) {
    throw new Error('Supply a private record identifier');
  }
  return value;
}

// The upstream caller verifies the outcome and supplies the same transitionKey on redelivery.
export function recordOutcome(db, input) {
  const { outcome, measurementConsent, source, timestampMs } = input;
  if (!work.has(outcome) || !Number.isSafeInteger(timestampMs) || timestampMs <= 0) {
    throw new Error('Expected a confirmed CRM transition and occurrence time');
  }
  const lead = opaqueKey(input.leadKey);
  const transition = opaqueKey(input.transitionKey);
  const eventId = randomUUID();
  let payload = null;
  if (measurementConsent === true) {
    const record = { outcome, measurementConsent, source, timestampMs, eventId };
    if (source === 'web') record.sourceUrl = new URL(input.sourceUrl).origin;
    if (input.oppref) record.oppref = input.oppref;
    if (outcome === 'payment_confirmed') {
      record.amountMinor = input.amountMinor;
      record.currency = input.currency;
    }
    conversionEvent(record);
    payload = JSON.stringify(record);
  }
  db.prepare(`INSERT INTO quetax_outcomes
    (outcome, transition_key, lead_key, event_id, occurred_ms, task, payload)
    VALUES (?, ?, ?, ?, ?, ?, ?) ON CONFLICT(outcome, transition_key) DO NOTHING`)
    .run(outcome, transition, lead, eventId, timestampMs, work.get(outcome), payload);
  const saved = db.prepare('SELECT event_id, lead_key FROM quetax_outcomes WHERE outcome=? AND transition_key=?')
    .get(outcome, transition);
  if (saved.lead_key !== lead) throw new Error('Transition already belongs to another lead');
  return saved.event_id;
}

export function withdrawMeasurement(db, leadKey) {
  db.prepare('UPDATE quetax_outcomes SET payload=NULL WHERE lead_key=?').run(opaqueKey(leadKey));
}

// Use one sender per database. Recheck current CRM consent immediately before each dispatch.
export async function deliverPending(db, { hasCurrentConsent, validateOnly = true, send = sendConversion }) {
  const records = db.prepare(`SELECT event_id, lead_key, payload FROM quetax_outcomes
    WHERE payload IS NOT NULL AND sent_ms IS NULL ORDER BY occurred_ms, event_id LIMIT 100`).all();
  const results = [];
  for (const row of records) {
    const consent = await hasCurrentConsent(row.lead_key);
    if (consent === false) {
      withdrawMeasurement(db, row.lead_key);
      continue;
    }
    if (consent !== true) continue;
    const current = db.prepare('SELECT payload FROM quetax_outcomes WHERE event_id=? AND sent_ms IS NULL').get(row.event_id);
    if (!current?.payload) continue;
    const result = await send(JSON.parse(current.payload), { validateOnly });
    if (!validateOnly && result.status >= 200 && result.status < 300 && !result.skipped) {
      db.prepare('UPDATE quetax_outcomes SET sent_ms=?, payload=NULL WHERE event_id=?').run(Date.now(), row.event_id);
    }
    results.push({ eventId: row.event_id, ...result });
  }
  return results;
}

export function pendingTasks(db) {
  return db.prepare(`SELECT event_id, lead_key, task, occurred_ms FROM quetax_outcomes
    WHERE task_done=0 ORDER BY occurred_ms, event_id LIMIT 100`).all();
}

export function finishTask(db, eventId) {
  db.prepare('UPDATE quetax_outcomes SET task_done=1 WHERE event_id=?').run(eventId);
}

export function outcomeReport(db, startMs, endMs) {
  if (!Number.isSafeInteger(startMs) || !Number.isSafeInteger(endMs) || endMs <= startMs) throw new Error('Expected an ordered time range');
  return db.prepare(`SELECT outcome, count(*) AS transitions, count(DISTINCT lead_key) AS distinct_leads,
    sum(task_done=0) AS open_tasks, count(sent_ms) AS api_accepted FROM quetax_outcomes
    WHERE occurred_ms>=? AND occurred_ms<? GROUP BY outcome ORDER BY outcome`).all(startMs, endMs);
}
