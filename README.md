# Sequora Security Solutions: website (v2 redesign)

Static, dependency-free site for **sequorasecurity.com**, ready for **Cloudflare Pages** (recommended) or **GitHub Pages**.

## What changed from v1
| Review item | What was done |
|---|---|
| Lightweight headings | Headings 500–600 weight, tighter letter-spacing |
| Section padding up to 112px | 64–88px (`--pad-section`) |
| Competing animations | One subtle hero animation (paused off-screen and for reduced-motion users); gentle fade-in on scroll. Blinking indicators, moving gradients and 3D scenes removed |
| Text-heavy services | Service cards with icons, plus a services page with **business benefit + deliverables** for each |
| Small secondary text | Body text 16px, lead text about 18px, muted text contrast ≥ 8:1 |
| Long homepage | Detail moved to dedicated pages: About, Services, Solutions, Industries, Resources, Assessment, Contact, Privacy |
| Five-column summary | Three pillars: **Assess · Secure · Maintain** |
| Generic shield logo | New hexagon "S" mark with three nodes for Assess / Secure / Maintain (`assets/img/logo-mark.svg`) |
| Open source buried | Dedicated **Solutions** page: 4 packages (Healthcare, SME, Finance, Enterprise Secure), sample architecture diagram, tech stack table, and an honest "Why open source?" section |
| Maturity model prominent | Moved to Resources |
| Risk assessment | Rebuilt: 12 questions, scored in the browser (nothing sent), clearly labelled **preliminary** |

### Security and technical changes
- **No inline styles or scripts anywhere**, so the CSP drops `'unsafe-inline'` entirely: `style-src 'self'; script-src 'self'`.
- **HTTP security headers** in `_headers` (Cloudflare Pages): CSP with `frame-ancestors 'none'`, X-Frame-Options DENY, HSTS, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP.
- **Forms (contact and opt-in assessment results)** go to a Cloudflare Worker at `/api/contact` (`worker/`). It runs on your own domain, validates everything server-side (same-origin check, honeypot, minimum fill time, field allow-list, length limits, header-injection stripping, blocking of passwords and card numbers) and emails you through **Cloudflare Email Service**. FormSubmit is only a backup if the Worker is unreachable, then the visitor's email app.
- Visible warning not to submit passwords, patient records or vulnerability details.
- **Works without JavaScript**: all content renders; JS only adds the mobile menu, animations, assessment scoring and form submission.
- Fonts self-hosted (Geist, OFL licence): no third-party requests, no tracking.
- SEO: unique title and description per page, canonical URLs, crawlable service URLs and anchors, `sitemap.xml`, `robots.txt`, JSON-LD, **Open Graph image** (`assets/img/og-image.png`).
- Accessibility: skip link, landmarks, visible focus, keyboard-operable menu (Esc closes), labelled form fields, `prefers-reduced-motion` support, live regions for form and quiz feedback.

## Editing
Pages live in `_src/pages/`. The shared header, footer and `<head>` are in `_src/build.py`. After editing, rebuild:
```bash
python3 _src/build.py      # writes *.html to the repo root
```
Site-wide settings (email, domain, Instagram) are in the `SITE` dict at the top of `build.py`.
CSS is in `assets/css/site.css` (organised: tokens → base → layout → nav → components → pages → motion → responsive).

## Carried over from the previous site
- Founder name and photo (`assets/img/founder.jpg`), mission and vision, FAQ (About page)
- Phone **+1 (868) 686-0404**, WhatsApp, `info@sequorasecurity.com`, Port of Spain address
- FormSubmit, kept only as a backup sender (see *Form email* below)
- **PDF risk report** (jsPDF 4.2.1, self-hosted in `assets/js/vendor/`, loaded only when requested)
- Assessment results sent to Sequora (now **opt-in** with name and email, instead of automatic)
- Old one-page links (`/#about`, `/#services`, `/#check`, `/#maturity`, …) redirect to the new pages
- `CNAME` (www.sequorasecurity.com) and the Cloudflare Web Analytics allowance in the CSP

## Before going live: please check
- [ ] `about.html`: check the founder facts are how you want them presented
- [ ] `privacy.html`: review the policy (it now mentions FormSubmit and Cloudflare Web Analytics)
- [ ] Deploy the form Worker (below) and send one test enquiry.

## Deploy
This repo is served by **GitHub Pages** from `main` with the custom domain in `CNAME`. **Merging this branch into `main` publishes the new site.** Until then, the live site is unchanged.

Preview before merging:
```bash
git checkout redesign-v2
python3 -m http.server 8000     # then open http://localhost:8000
```

### Form email: Cloudflare Worker (required for reliable delivery)
In December 2026, FormSubmit's endpoint stopped responding (requests timed out for every address), so no form emails arrived. Forms now go to a small Worker on your own domain.

**Why it doesn't send "to info@" directly:** info@ is an Email Routing *forwarding* address, not a mailbox. On the Workers Free plan, Cloudflare sends only to **verified destination addresses**, so the Worker emails the inbox info@ forwards to. The result is the same: it lands where info@ mail lands. Replies go to the visitor (Reply-To).

One-time setup:
1. Cloudflare dashboard → **sequorasecurity.com → Email → Email Routing → Destination addresses**: note the verified address (e.g. sequora.css@gmail.com). Put it in `worker/wrangler.jsonc` → `NOTIFY_TO`.
2. Cloudflare → **Email Service / Email Sending**: enable sending for `sequorasecurity.com` (adds the DNS records). `NOTIFY_FROM` is `website@sequorasecurity.com`.
3. Deploy from this repo:
   ```bash
   cd worker
   npx wrangler login
   npx wrangler deploy
   ```
   The route `www.sequorasecurity.com/api/*` sends form posts to the Worker. The rest of the site keeps serving from GitHub Pages.
4. Test: submit the contact form on the live site. If it fails, run `npx wrangler tail` while submitting to see the error. `E_EMAIL_SENDING_NOT_READY` means step 2 isn't finished yet.

### Security headers
GitHub Pages can't send custom HTTP headers. The CSP is set by a `<meta>` tag, which can't enforce `frame-ancestors` (clickjacking protection). The domain already uses Cloudflare (Web Analytics), so add the headers from `_headers` as a Cloudflare **Transform Rule → Modify Response Header** on www.sequorasecurity.com. Alternatively, move hosting to **Cloudflare Pages**, which reads `_headers` automatically.
