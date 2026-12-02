const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('./meta-test-compiler.cjs');
// Transpile the launcher in isolation: parsing must accept only Facebook-origin WA_EMBEDDED_SIGNUP messages.
const source = fs.readFileSync('src/services/whatsappEmbeddedSignup.ts', 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod = { exports: {} }; new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}));
const { parseEmbeddedSignupMessage: parse } = mod.exports;
test('ORQ140 Embedded Signup message: Facebook origin only, FINISH with numeric ids, CANCEL', () => {
  const finish = JSON.stringify({ type: 'WA_EMBEDDED_SIGNUP', event: 'FINISH', data: { waba_id: '9001', phone_number_id: '556' } });
  assert.deepEqual(parse('https://www.facebook.com', finish), { finished: true, wabaId: '9001', phoneNumberId: '556' });
  assert.deepEqual(parse('https://web.facebook.com', JSON.parse(finish)), { finished: true, wabaId: '9001', phoneNumberId: '556' });
  assert.equal(parse('https://evil.example', finish), null);
  assert.equal(parse('https://facebook.com.evil.example', finish), null);
  assert.equal(parse('https://www.facebook.com', JSON.stringify({ type: 'WA_EMBEDDED_SIGNUP', event: 'FINISH', data: { waba_id: 'x', phone_number_id: '556' } })), null);
  assert.deepEqual(parse('https://www.facebook.com', JSON.stringify({ type: 'WA_EMBEDDED_SIGNUP', event: 'CANCEL', data: {} })), { finished: false, cancelled: true });
  assert.equal(parse('https://www.facebook.com', 'not json'), null);
  assert.equal(parse('https://www.facebook.com', JSON.stringify({ type: 'OTHER' })), null);
});
