// Call from a trusted CRM worker after verifying the upstream record or webhook.
const outcomes = new Map([
  ['enquiry_received', ['lead_created', 'customer_action']],
  ['consultation_booked', ['appointment_scheduled', 'customer_action']],
  ['lead_qualified', ['custom', 'custom']],
  ['payment_confirmed', ['order_created', 'contents']],
]);

export function conversionEvent(record) {
  if (record.measurementConsent !== true) return null;
  const mapping = outcomes.get(record.outcome);
  if (!mapping) throw new Error('Unrecognized outcome');
  // Persist one random UUID per business transition before the first delivery.
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(record.eventId)) throw new Error('Expected an opaque event UUID');
  if (!Number.isSafeInteger(record.timestampMs)) throw new Error('Expected an event timestamp in milliseconds');
  const [type, shape] = mapping;
  const data = { type: shape };
  const event = { type, data, id: record.eventId, timestamp_ms: record.timestampMs, opt_out: true, action_source: record.source };
  if (!['web', 'phone_call', 'email', 'offline', 'other'].includes(record.source)) throw new Error('Unknown action source');
  if (record.source === 'web') {
    const page = new URL(record.sourceUrl);
    if (page.origin !== 'https://quetax.com') throw new Error('Unknown web source');
    event.source_url = page.origin;
  }
  if (type === 'custom') event.custom_event_name = 'qualified_lead';
  if (type === 'order_created') {
    if (!Number.isSafeInteger(record.amountMinor) || record.amountMinor <= 0 || !/^[A-Z]{3}$/.test(record.currency)) throw new Error('Expected the settled amount and currency');
    data.amount = record.amountMinor;
    data.currency = record.currency;
  }
  if (typeof record.oppref === 'string' && record.oppref) event.oppref = record.oppref;
  return event;
}

export async function sendConversion(record, { validateOnly = true, env = process.env, fetchImpl = fetch } = {}) {
  const event = conversionEvent(record);
  if (!event) return { skipped: true };
  const pixel = env.OPENAI_ADS_PIXEL_ID;
  const key = env.OPENAI_ADS_CONVERSIONS_KEY;
  if (!pixel || !key) throw new Error('Configure the Pixel ID and source-scoped server secret');
  const url = new URL('https://bzr.openai.com/v1/events');
  url.searchParams.set('pid', pixel);
  const response = await fetchImpl(url, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10000),
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ validate_only: validateOnly, events: [event] }),
  });
  if (!response.ok) throw new Error('Conversion API returned HTTP ' + response.status);
  return { status: response.status, validateOnly };
}
