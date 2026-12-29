// Cloudflare Pages Function: POST /api/contact
// Server-side validation, bot checks and delivery by email through the Resend API.
// Environment variables (Cloudflare Pages → Settings → Variables and secrets):
//   RESEND_API_KEY  (secret)  API key from resend.com
//   CONTACT_TO                inbox that receives enquiries, e.g. info@sequorasecurity.com
//   CONTACT_FROM              verified sender, e.g. "Sequora Website <website@sequorasecurity.com>"
// Rate limiting: add a Cloudflare WAF rate-limiting rule for /api/contact (e.g. 5 requests / 10 min / IP).

const TOPICS = ['consultation', 'assessment', 'solutions', 'monitoring', 'training', 'incident', 'other'];
const EMAIL_RE = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,180}\.[a-z]{2,24}$/i;
const SENSITIVE_RE = /(password|passwd|pwd)\s*[:=]|\b\d{13,19}\b/i;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function onRequestPost({ request, env }) {
  // Same-origin only
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: 'Forbidden.' }, 403);
  if (!(request.headers.get('Content-Type') || '').includes('application/json')) return json({ error: 'Unsupported request.' }, 415);
  if (Number(request.headers.get('Content-Length') || 0) > 10_000) return json({ error: 'Message too large.' }, 413);

  let d;
  try { d = await request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }

  // Bot checks: honeypot filled, or submitted faster than a human could type → pretend success, drop it.
  const elapsed = Date.now() - Number(d.ts || 0);
  if (clean(d.website, 200) || !(elapsed > 3000 && elapsed < 86_400_000)) return json({ ok: true });

  const f = {
    name: clean(d.name, 100), email: clean(d.email, 160), company: clean(d.company, 120),
    topic: TOPICS.includes(d.topic) ? d.topic : 'other', message: clean(d.message, 2000),
  };
  if (f.name.length < 2) return json({ error: 'Please enter your name.' }, 422);
  if (!EMAIL_RE.test(f.email)) return json({ error: 'Please enter a valid email address.' }, 422);
  if (f.message.length < 10) return json({ error: 'Please tell us a little more about what you need.' }, 422);
  if (d.consent !== true) return json({ error: 'Please confirm the privacy consent.' }, 422);
  if (SENSITIVE_RE.test(f.message)) return json({ error: 'Please remove passwords or card numbers from your message.' }, 422);

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json({ error: 'The contact form is not configured yet. Please email us directly.' }, 503);
  }

  const html = `<h2>New website enquiry</h2><table cellpadding="6">${
    Object.entries(f).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')
  }</table>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: f.email,
      subject: `Website enquiry (${f.topic}): ${f.name.replace(/[\r\n]/g, ' ')}`, html }),
  });
  if (!r.ok) return json({ error: 'We could not send your message. Please email us directly.' }, 502);
  return json({ ok: true });
}

export const onRequest = () => json({ error: 'Method not allowed.' }, 405);
