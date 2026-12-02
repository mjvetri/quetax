import assert from 'node:assert/strict';
import test from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { initializeCrmBridge, recordOutcome, deliverPending, pendingTasks, withdrawMeasurement, finishTask, outcomeReport } from '../server/crm-outcomes.mjs';

test('CRM transitions queue one internal task, retry with a stable ID and suppress withdrawn events', async () => {
  const db = new DatabaseSync(':memory:');
  try {
    initializeCrmBridge(db);
    const input = { leadKey: 'l1', transitionKey: 'r1', outcome: 'enquiry_received', source: 'email',
      timestampMs: 123, measurementConsent: true };
    const id = recordOutcome(db, input);
    assert.equal(recordOutcome(db, input), id);
    assert.throws(() => recordOutcome(db, { ...input, leadKey: 'l2' }));
    const sent = [];
    const options = { hasCurrentConsent: async () => true, send: async (record, opts) => {
      sent.push([record.eventId, opts.validateOnly]);
      return { status: 202, validateOnly: opts.validateOnly };
    } };
    await deliverPending(db, options);
    await assert.rejects(deliverPending(db, { ...options, validateOnly: false, send: async () => { throw Error('temporary'); } }));
    await deliverPending(db, { ...options, validateOnly: false });
    await deliverPending(db, { ...options, validateOnly: false });
    assert.deepEqual(sent, [[id,true],[id,false]]);
    assert.equal(pendingTasks(db).length, 1);
    finishTask(db, id);
    recordOutcome(db, { ...input, outcome: 'lead_qualified', transitionKey: 'r2' });
    withdrawMeasurement(db, 'l1');
    recordOutcome(db, { ...input, transitionKey: 'r3', measurementConsent: false });
    assert.equal((await deliverPending(db, options)).length, 0);
    assert.equal(pendingTasks(db).length, 2);
    assert.equal(outcomeReport(db, 0, 200).find(r => r.outcome==='enquiry_received').api_accepted, 1);
  } finally { db.close(); }
});
