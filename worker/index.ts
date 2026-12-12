import { isValidRegistration } from '../src/lib/registration';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  GOOGLE_SHEETS_WEBHOOK_URL?: string;
  REGISTRATION_SECRET?: string;
}

const json = (body: object, status = 200) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store' },
});

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (url.pathname !== '/api/register') return json({ error: 'Not found.' }, 404);
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return json({ error: 'Invalid origin.' }, 403);
    if (!env.GOOGLE_SHEETS_WEBHOOK_URL || !env.REGISTRATION_SECRET) {
      return json({
        error: 'Registration is not available yet. Please try again later.',
        code: !env.REGISTRATION_SECRET ? 'MISSING_REGISTRATION_SECRET' : 'MISSING_SHEETS_ENDPOINT',
      }, 503);
    }
    if (!request.headers.get('Content-Type')?.includes('application/json')) {
      return json({ error: 'Expected JSON.' }, 415);
    }
    let data: Record<string, unknown>;
    try {
      const body = await request.text();
      if (body.length > 4096) return json({ error: 'Request too large.' }, 413);
      data = JSON.parse(body);
    } catch {
      return json({ error: 'Invalid registration.' }, 400);
    }
    if (!isValidRegistration(data) || typeof data.submissionId !== 'string'
      || !/^[0-9a-f-]{36}$/i.test(data.submissionId)) {
      return json({ error: 'Please enter your name, a valid phone number and town/area.' }, 400);
    }
    try {
      const endpoint = new URL(env.GOOGLE_SHEETS_WEBHOOK_URL);
      if (endpoint.origin !== 'https://script.google.com' || !endpoint.pathname.endsWith('/exec')) {
        return json({ error: 'Registration is not available yet. Please try again later.' }, 503);
      }
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name.trim(), phone: data.phone.trim(), location: data.location.trim(),
          submissionId: data.submissionId, secret: env.REGISTRATION_SECRET,
        }),
        redirect: 'follow', signal: AbortSignal.timeout(25000),
      });
      const result = await response.json() as { ok?: boolean };
      if (!response.ok || result.ok !== true) throw new Error('Save not confirmed');
      return json({ ok: true });
    } catch {
      return json({ error: 'We could not confirm your registration. Please try again.' }, 502);
    }
  },
};
