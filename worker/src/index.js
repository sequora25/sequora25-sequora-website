// Sequora website form handler: Cloudflare Worker on www.sequorasecurity.com/api/*
// Receives the contact form and the opt-in assessment results, validates them,
// and emails them through Cloudflare Email Service (send_email binding).
// No third-party form service is involved.

const MAX_BODY = 12_000;
const EMAIL_RE = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,180}\.[a-z]{2,24}$/i;
const SENSITIVE_RE = /(password|passwd|pwd)\s*[:=]|\b\d{13,19}\b/i;
const SUBJECTS = {
  contact: 'New Sequora contact form submission',
  assessment: 'New Sequora security check submission',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/contact') return json({ error: 'Not found.' }, 404);
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);

    // Same-origin only: the form lives on www.sequorasecurity.com
    const origin = request.headers.get('Origin');
    const allowed = (env.ALLOWED_ORIGINS || 'https://www.sequorasecurity.com,https://sequorasecurity.com').split(',');
    if (!origin || !allowed.includes(origin)) return json({ error: 'Forbidden.' }, 403);
    if (!(request.headers.get('Content-Type') || '').includes('application/json')) return json({ error: 'Unsupported request.' }, 415);

    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ error: 'Message too large.' }, 413);
    let d;
    try { d = JSON.parse(raw); } catch { return json({ error: 'Invalid request.' }, 400); }

    // Bot checks: honeypot filled, or submitted faster than a person could → accept silently, send nothing.
    const elapsed = Date.now() - Number(d.ts || 0);
    if (clean(d.website, 200) || !(elapsed > 3000 && elapsed < 86_400_000)) return json({ ok: true });

    const kind = d.kind === 'assessment' ? 'assessment' : 'contact';
    const name = oneLine(d.name, 100);
    const email = oneLine(d.email, 160);
    if (name.length < 2) return json({ error: 'Please enter your name.' }, 422);
    if (!EMAIL_RE.test(email)) return json({ error: 'Please enter a valid email address.' }, 422);

    // Only known fields are forwarded, each length-limited.
    const ALLOWED = kind === 'contact'
      ? ['Company', 'Topic', 'Message']
      : ['Company', 'Industry', 'Employees', 'Risk score', 'Risk level', 'Priorities'];
    const fields = d.fields && typeof d.fields === 'object' ? d.fields : {};
    const lines = [`Name: ${name}`, `Email: ${email}`];
    for (const k of ALLOWED) {
      const v = clean(fields[k], k === 'Message' || k === 'Priorities' ? 3000 : 200);
      if (v) lines.push(k === 'Message' ? `\nMessage:\n${v}` : `${k}: ${v}`);
    }
    if (kind === 'contact' && clean(fields.Message, 3000).length < 10) return json({ error: 'Please tell us a little more about what you need.' }, 422);
    if (SENSITIVE_RE.test(lines.join('\n'))) return json({ error: 'Please remove passwords or card numbers from your message.' }, 422);

    const text = `${lines.join('\n')}\n\n--\nSent from ${url.host} (${kind} form) at ${new Date().toISOString()}`;
    try {
      await env.EMAIL.send({
        to: env.NOTIFY_TO,          // a verified Email Routing destination address
        from: env.NOTIFY_FROM,      // an address on sequorasecurity.com
        replyTo: email,
        subject: `${SUBJECTS[kind]}: ${name}`,
        text,
      });
    } catch (err) {
      console.error('send failed', err && (err.code || err.message));
      return json({ error: 'We could not send your message. Please email info@sequorasecurity.com.' }, 502);
    }
    return json({ ok: true });
  },
};
