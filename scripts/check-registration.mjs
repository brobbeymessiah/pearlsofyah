import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const registration = readFileSync('src/lib/registration.ts', 'utf8');
const worker = readFileSync('worker/index.ts', 'utf8').replace(/import .*?;\r?\n/, '');
const compiled = ts.transpileModule(registration + '\n' + worker, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { default: api } = await import('data:text/javascript;base64,' + Buffer.from(compiled).toString('base64'));
const env = {
  ASSETS: { fetch: async () => new Response('asset') },
  GOOGLE_SHEETS_WEBHOOK_URL: 'https://script.google.com/macros/s/test/exec',
  REGISTRATION_SECRET: 'test-secret',
};
const valid = { name: 'Test Person', phone: '+233 054 123 4567', location: 'Accra', submissionId: crypto.randomUUID() };
const request = (body = valid) => new Request('https://example.com/api/register', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});
assert.equal((await api.fetch(request(), { ASSETS: env.ASSETS })).status, 503);
assert.equal((await api.fetch(request({ ...valid, phone: 'invalid' }), env)).status, 400);
assert.equal((await api.fetch(request(null), env)).status, 400);
assert.equal((await api.fetch(new Request('https://example.com/api/register'), env)).status, 405);
const originalFetch = globalThis.fetch;
let posted;
try {
  globalThis.fetch = async (_url, options) => {
    posted = JSON.parse(options.body);
    return Response.json({ ok: true });
  };
  assert.deepEqual(await (await api.fetch(request(), env)).json(), { ok: true });
  assert.equal(posted.phone, valid.phone);
  assert.equal(posted.secret, env.REGISTRATION_SECRET);
  globalThis.fetch = async () => Response.json({ ok: false });
  assert.equal((await api.fetch(request(), env)).status, 502);
  globalThis.fetch = async () => { throw new Error('Network unavailable'); };
  assert.equal((await api.fetch(request(), env)).status, 502);
} finally {
  globalThis.fetch = originalFetch;
}
console.log('Registration API checks passed: validation, configuration, confirmed saves and upstream failures.');
