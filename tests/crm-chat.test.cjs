'use strict';
// CRM omnichannel chat: service contract (synthetic fixtures only).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('./meta-test-compiler.cjs');
const root = path.join(__dirname, '..');
function load(file, mocks, globals = {}) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const result = ts.transpileModule(source.replaceAll('import.meta.env.VITE_API_URL', '"https://fixture.invalid"'), {
    fileName: file, reportDiagnostics: true,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, isolatedModules: true },
  });
  assert.deepEqual(result.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error), [], file);
  const exports = {};
  vm.runInNewContext(result.outputText, { exports, require: name => { assert.ok(name in mocks, name); return mocks[name]; }, Error, Date, Intl, URL, URLSearchParams, AbortController, DOMException, setTimeout, clearTimeout, ...globals }, { filename: file });
  return exports;
}
class AppApiError extends Error { constructor(message, code, status) { super(message); this.code = code; this.status = status; } }
const id = n => `10000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const org = id(10), lead = id(20), opp = id(21);
const thread = { id: id(3), channel: 'whatsapp', assetId: id(2), externalThreadId: '5511987654321', contactId: null, leadId: lead, opportunityId: null, propertyId: null, assigneeMembershipId: null, status: 'open', participantName: null, lastMessageAt: null, windowEndsAt: null, optOut: false, canSend: false, sendBlockedReason: 'WINDOW_CLOSED' };
const response = data => ({ ok: true, status: 200, json: async () => ({ success: true, data }) });
function transport(fetch) {
  const meta = load('src/services/metaApi.ts', { '../auth/session': { ensureValidAuthSession: async () => ({ accessToken: 'fixture-only' }) }, './appApi': { AppApiError } }, { fetch });
  return load('src/services/conversationsApi.ts', { './appApi': { AppApiError }, './metaApi': meta });
}

test('CRM chat: phone forms match the backend (Brazilian ninth digit both ways, "+" keeps the country code)', () => {
  const api = transport(async () => { throw new Error('no network'); });
  assert.deepEqual([...api.whatsappNumbers('(11) 98765-4321')], ['5511987654321', '551187654321']);
  assert.deepEqual([...api.whatsappNumbers('+1 415 555 0100')], ['14155550100']);
  assert.deepEqual([...api.whatsappNumbers('123')], []);
  assert.deepEqual([...api.whatsappNumbers(null)], []);
});

test('CRM chat: list by lead, link/unlink, templates and start send exact requests', async () => {
  const calls = [];
  const api = transport(async (url, init) => {
    const p = new URL(url); calls.push({ path: p.pathname, query: Object.fromEntries(p.searchParams), body: init.body ? JSON.parse(init.body) : undefined });
    if (p.pathname.endsWith('/meta/conversations')) return response({ items: [thread], page: 1, pageSize: 20, totalItems: 1, totalPages: 1 });
    if (p.pathname.endsWith('/link')) return response(thread);
    if (p.pathname.endsWith('/templates')) return response([{ name: 'boas_vindas', language: 'pt_BR', category: 'UTILITY', header: null, body: 'Olá {{1}}', footer: null, parameterCount: 1 }]);
    if (p.pathname.endsWith('/start')) return response({ threadId: thread.id, message: { id: id(5), threadId: thread.id, externalMessageId: 'wamid.1', direction: 'outbound', text: 'Olá João', status: 'sent', createdAt: '2026-12-11T12:00:00Z' } });
    throw new Error('unexpected ' + p.pathname);
  });
  assert.equal((await api.listConversations(org, { leadId: lead })).items[0].id, thread.id);
  assert.deepEqual(calls[0].query, { page: '1', pageSize: '20', leadId: lead });
  await api.listConversations(org, { unlinked: true });
  assert.deepEqual(calls[1].query, { page: '1', pageSize: '20', unlinked: 'true' });
  await assert.rejects(api.listConversations(org, { leadId: lead, opportunityId: opp }), { code: 'VALIDATION_ERROR' });
  await api.linkConversation(org, thread.id, { leadId: lead, opportunityId: null });
  await api.linkConversation(org, thread.id, { leadId: null, opportunityId: null });
  assert.deepEqual(calls.slice(2).map(c => c.body), [{ leadId: lead, opportunityId: null }, { leadId: null, opportunityId: null }]);
  await assert.rejects(api.linkConversation(org, thread.id, { leadId: lead, opportunityId: opp }), { code: 'VALIDATION_ERROR' });
  assert.equal((await api.listWhatsappTemplates(org))[0].parameterCount, 1);
  const started = await api.startWhatsappConversation(org, { target: { opportunityId: opp }, templateName: 'boas_vindas', language: 'pt_BR', parameters: ['João'], idempotencyKey: 'fixture-1' });
  assert.equal(started.threadId, thread.id);
  assert.deepEqual(calls.at(-1).body, { leadId: null, opportunityId: opp, templateName: 'boas_vindas', language: 'pt_BR', parameters: ['João'], idempotencyKey: 'fixture-1' });
  assert.equal(calls.length, 6);
});
