import assert from 'node:assert/strict';
import test from 'node:test';
import { configureMeasurement, contactLink, measureContact, measurePage } from '../src/openaiMeasurement.ts';
import { conversionEvent, sendConversion } from '../server/openai-conversions.mjs';

test('consent, SDK loading, SPA views, contact actions and withdrawal', () => {
  let script;
  globalThis.window = {};
  globalThis.document = { createElement: () => ({}), head: { appendChild: s => { script = s; } } };
  configureMeasurement('fixture', false);
  measurePage('home');
  assert.equal(script, undefined);
  configureMeasurement('fixture', true);
  measurePage('home');
  configureMeasurement('fixture', false);
  const calls = [];
  window.oaiq = (...args) => calls.push(args);
  script.onload();
  assert.equal(calls.some(c => c[0] === 'measure'), false);
  configureMeasurement('fixture', true);
  measurePage('home'); measurePage('home'); measurePage('contact');
  measureContact('contact_form_whatsapp_handoff');
  const measured = calls.filter(c => c[0] === 'measure');
  assert.deepEqual(measured.map(c => c[1]), ['page_viewed', 'page_viewed', 'custom']);
  assert.equal(measured[2][3].custom_event_name, 'contact_form_whatsapp_handoff');
  assert.equal(new Set(measured.map(c => c[3].event_id)).size, 3);
  configureMeasurement('fixture', false);
  measureContact('email_click');
  assert.equal(calls.filter(c => c[0] === 'measure').length, 3);
});

test('recognizes contact link protocols without sending addresses or query strings', () => {
  assert.equal(contactLink('mailto:example@example.test'), 'email_click');
  assert.equal(contactLink('tel:+000000'), 'phone_click');
  assert.equal(contactLink('https://wa.me/123?text=private'), 'whatsapp_click');
  assert.equal(contactLink('https://wa.me.example.test/'), undefined);
});

const sample = { outcome: 'enquiry_received', source: 'email', measurementConsent: true,
  eventId: '13c7f83e-49ae-49c2-8560-e29356a8f6dd', timestampMs: Date.now() };

test('each trusted outcome maps to its own definition, with a stable ID on retry', () => {
  for (const [outcome, type] of Object.entries({ enquiry_received: 'lead_created',
    consultation_booked: 'appointment_scheduled', lead_qualified: 'custom', payment_confirmed: 'order_created' })) {
    const record = { ...sample, outcome, amountMinor: 10000, currency: 'INR' };
    assert.equal(conversionEvent(record).type, type);
    assert.deepEqual(conversionEvent(record), conversionEvent(record));
  }
  assert.equal(conversionEvent({ ...sample, outcome: 'lead_qualified' }).custom_event_name, 'qualified_lead');
  assert.throws(() => conversionEvent({ ...sample, outcome: 'payment_confirmed' }));
  assert.throws(() => conversionEvent({ ...sample, outcome: 'button_clicked' }));
  assert.equal(conversionEvent({ ...sample, source: 'web', sourceUrl: 'https://quetax.com/contact?private=value' }).source_url, 'https://quetax.com');
});

test('CAPI defaults to validation, suppresses denied events and surfaces transport errors', async () => {
  const env = { OPENAI_ADS_PIXEL_ID: 'fixture', OPENAI_ADS_CONVERSIONS_KEY: 'mock-only' };
  let requests = 0;
  const options = { env, fetchImpl: async (url, init) => {
    requests++;
    assert.equal(url.hostname, 'bzr.openai.com');
    assert.equal(init.redirect, 'error');
    const body = JSON.parse(init.body);
    assert.equal(body.validate_only, true);
    assert.equal(body.events[0].id, sample.eventId);
    assert.equal(init.body.includes('mock-only'), false);
    return { ok: true, status: 200 };
  }};
  await sendConversion({ ...sample, measurementConsent: false }, options);
  assert.equal(requests, 0);
  await sendConversion(sample, options);
  assert.equal(requests, 1);
  await assert.rejects(sendConversion(sample, { env, fetchImpl: async () => ({ ok: false, status: 429 }) }), /429/);
  await assert.rejects(sendConversion(sample, { env: {} }), /secret/);
});
