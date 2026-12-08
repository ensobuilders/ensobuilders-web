import type { APIRoute } from 'astro';

export const prerender = false; // runs as a Vercel function

/**
 * Receives both enquiry forms and emails them to ENSŌ via Resend.
 * Env vars (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY   — from resend.com, domain ensobuilders.es verified
 *   ENQUIRY_TO       — e.g. info@ensobuilders.es
 *   ENQUIRY_FROM     — e.g. "ENSŌ website <web@ensobuilders.es>"
 */
const REQUIRED: Record<string, string[]> = {
  project: ['scope', 'location', 'name', 'email', 'consent'],
  quick: ['scope', 'name', 'email', 'consent'],
  partner: ['agency', 'listing', 'location', 'objective', 'urgency', 'name', 'email', 'phone', 'consent'],
};
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (ok: boolean, status = 200, error?: string) =>
    wantsJson
      ? new Response(JSON.stringify({ ok, error, redirect: '/enquiry/thank-you' }), { status, headers: { 'content-type': 'application/json' } })
      : ok ? Response.redirect(new URL('/enquiry/thank-you', request.url), 303) : new Response(error ?? 'Error', { status });

  let data: FormData;
  try { data = await request.formData(); } catch { return reply(false, 400, 'invalid'); }

  if (String(data.get('website') ?? '').trim()) return reply(true); // honeypot: pretend success

  const f = String(data.get('form') ?? '');
  const variant = f === 'partner' || f === 'quick' ? f : 'project';
  const fields = Object.fromEntries([...data.entries()].filter(([k]) => !['website', 'form'].includes(k)).map(([k, v]) => [k, String(v).trim().slice(0, 4000)]));
  const missing = REQUIRED[variant].filter((k) => !fields[k]);
  if (missing.length) return reply(false, 422, `missing: ${missing.join(', ')}`);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return reply(false, 422, 'email');

  const key = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const to = import.meta.env.ENQUIRY_TO ?? process.env.ENQUIRY_TO;
  const from = import.meta.env.ENQUIRY_FROM ?? process.env.ENQUIRY_FROM;
  if (!key || !to || !from) { console.error('Enquiry received but email is not configured', fields); return reply(false, 500, 'not configured'); }

  const tag = variant === 'partner' ? `PARTNER · ${fields.agency}` : [fields.scope, fields.location, fields.budget].filter(Boolean).join(' · ');
  const rows = Object.entries(fields).map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#5F5A54;vertical-align:top">${esc(k)}</td><td style="padding:6px 0">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from, to: [to], reply_to: fields.email,
      subject: `Enquiry · ${fields.name} · ${tag}`,
      html: `<div style="font-family:Arial,sans-serif;color:#22262A"><h2 style="font-weight:400">New ${variant} enquiry</h2><table>${rows}</table></div>`,
    }),
  });
  if (!res.ok) { console.error('Resend error', res.status, await res.text()); return reply(false, 502, 'send failed'); }
  return reply(true);
};
