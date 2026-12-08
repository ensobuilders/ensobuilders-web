import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const prerender = false; // runs as a Vercel function

/**
 * Receives the enquiry forms and emails them through the ENSŌ mailbox (DonDominio SMTP).
 * Vercel → Settings → Environment Variables:
 *   SMTP_USER   info@ensobuilders.es            (full mailbox address)
 *   SMTP_PASS   mailbox password
 *   SMTP_HOST   smtp.dondominio.com             (optional, default)
 *   SMTP_PORT   587                             (optional, default; STARTTLS)
 *   ENQUIRY_TO  info@ensobuilders.es            (optional, defaults to SMTP_USER)
 */
const REQUIRED: Record<string, string[]> = {
  project: ['scope', 'location', 'name', 'email', 'consent'],
  quick: ['scope', 'name', 'email', 'consent'],
  partner: ['agency', 'listing', 'location', 'objective', 'urgency', 'name', 'email', 'phone', 'consent'],
};
const LABELS: Record<string, string> = {
  scope: 'Project', location: 'Location', profile: 'Profile', budget: 'Investment', status: 'Property status',
  away: 'Away from the house', start: 'Ideal start', name: 'Name', email: 'Email', phone: 'Phone / WhatsApp',
  country: 'Home country', notes: 'Notes', agency: 'Agency', listing: 'Listing', objective: 'Buyer objective', urgency: 'Timing', consent: 'Consent',
};
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const env = (k: string) => (import.meta.env[k] as string | undefined) ?? process.env[k];

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (ok: boolean, status = 200, error?: string) =>
    wantsJson
      ? new Response(JSON.stringify({ ok, error, redirect: '/enquiry/thank-you' }), { status, headers: { 'content-type': 'application/json' } })
      : ok ? Response.redirect(new URL('/enquiry/thank-you', request.url), 303) : new Response(error ?? 'Error', { status });

  let data: FormData;
  try { data = await request.formData(); } catch { return reply(false, 400, 'invalid'); }
  if (String(data.get('website') ?? '').trim()) return reply(true); // honeypot

  const f = String(data.get('form') ?? '');
  const variant = f === 'partner' || f === 'quick' ? f : 'project';
  const fields = Object.fromEntries([...data.entries()].filter(([k]) => !['website', 'form'].includes(k)).map(([k, v]) => [k, String(v).trim().slice(0, 4000)]));
  const missing = REQUIRED[variant].filter((k) => !fields[k]);
  if (missing.length) return reply(false, 422, `missing: ${missing.join(', ')}`);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return reply(false, 422, 'email');

  const user = env('SMTP_USER'); const pass = env('SMTP_PASS');
  if (!user || !pass) { console.error('Enquiry received but SMTP is not configured', fields); return reply(false, 500, 'not configured'); }
  const to = env('ENQUIRY_TO') ?? user;
  const transport = nodemailer.createTransport({
    host: env('SMTP_HOST') ?? 'smtp.dondominio.com',
    port: Number(env('SMTP_PORT') ?? 587),
    secure: Number(env('SMTP_PORT') ?? 587) === 465,
    requireTLS: Number(env('SMTP_PORT') ?? 587) !== 465,
    auth: { user, pass },
  });

  const tag = variant === 'partner' ? `PARTNER · ${fields.agency}` : [fields.scope, fields.location, fields.budget].filter(Boolean).join(' · ');
  const rows = Object.entries(fields).filter(([k]) => k !== 'consent')
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#5F5A54;vertical-align:top;white-space:nowrap">${esc(LABELS[k] ?? k)}</td><td style="padding:6px 0">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('');
  const text = Object.entries(fields).filter(([k]) => k !== 'consent').map(([k, v]) => `${LABELS[k] ?? k}: ${v}`).join('\n');

  try {
    // 1) Notification to ENSŌ
    await transport.sendMail({
      from: `"ENSŌ website" <${user}>`, to, replyTo: `"${fields.name.replace(/"/g, '')}" <${fields.email}>`,
      subject: `New enquiry · ${fields.name} · ${tag}`,
      text,
      html: `<div style="font-family:Arial,sans-serif;color:#22262A;font-size:15px"><p style="color:#8A603F;letter-spacing:2px;font-size:12px">NEW ${variant.toUpperCase()} ENQUIRY · REPLY WITHIN 2 WORKING DAYS</p><table>${rows}</table></div>`,
    });
    // 2) Acknowledgement to the client (failure here must not lose the lead)
    await transport.sendMail({
      from: `"ENSŌ Builders" <${user}>`, to: fields.email, replyTo: user,
      subject: 'We have received your enquiry · ENSŌ Builders',
      text: `Dear ${fields.name},\n\nThank you for contacting ENSŌ Builders. We have received your enquiry and a partner of the firm will reply within two working days, usually to arrange a first visit to the property. The first visit is free and without commitment.\n\nIf you want to add anything, simply reply to this email.\n\nENSŌ Builders\nRenovation on the Costa del Sol · Torreblanca to Estepona\nhttps://ensobuilders.es`,
    }).catch((e) => console.error('Acknowledgement failed', e));
  } catch (e) {
    console.error('SMTP send failed', e, fields);
    return reply(false, 502, 'send failed');
  }
  return reply(true);
};
