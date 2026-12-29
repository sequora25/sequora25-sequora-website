#!/usr/bin/env python3
"""Sequora site builder.

Each page in _src/pages/*.html starts with a JSON header between <!--meta and -->.
This script wraps every page in the shared layout (head, header, footer) and writes
plain static HTML to the repo root, ready for GitHub Pages or Cloudflare Pages.

    python3 _src/build.py

No dependencies beyond the Python standard library.
"""
import json, re, pathlib, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_src" / "pages"

SITE = {
    "name": "Sequora Security Solutions",
    "url": "https://www.sequorasecurity.com",      # canonical domain (matches CNAME)
    "email": "info@sequorasecurity.com",
    "phone": "+1 (868) 686-0404",
    "tel": "+18686860404",
    "whatsapp": "https://wa.me/18686860404",
    "city": "Port of Spain, Trinidad and Tobago",
    "instagram": "https://www.instagram.com/sequora_security/",
    "tagline": "Securing Tomorrow, Today!",
}

NAV = [
    ("index.html", "Home"),
    ("about.html", "About"),
    ("services.html", "Services"),
    ("solutions.html", "Solutions"),
    ("industries.html", "Industries"),
    ("resources.html", "Resources"),
]

# Simple line icons (24px, stroke = currentColor)
ICONS = {
    "risk":    '<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    "infra":   '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
    "monitor": '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    "ir":      '<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/><circle cx="12" cy="12" r="3"/>',
    "train":   '<path d="M3 8.5 12 4l9 4.5-9 4.5L3 8.5Z"/><path d="M7 10.5V15c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.5"/>',
    "advise":  '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11h7M8.5 14h4"/>',
    "scan":    '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6M11 8v6"/>',
    "lock":    '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    "health":  '<path d="M12 21s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 6c-2.2 4.6-9.2 9-9.2 9Z"/><path d="M9 12h6M12 9v6"/>',
    "shop":    '<path d="M4 9h16l-1.5 11h-13L4 9Z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/>',
    "bank":    '<path d="m3 9 9-5 9 5M5 9v9M19 9v9M9.5 9v9M14.5 9v9M3 20h18"/>',
    "law":     '<path d="M12 3v18M6 21h12M5 7h14M7 7l-3 7a3 3 0 0 0 6 0L7 7ZM17 7l-3 7a3 3 0 0 0 6 0l-3-7Z"/>',
    "gov":     '<path d="M3 21h18M5 21V10M19 21V10M9 21v-7h6v7M2 10l10-6 10 6"/>',
    "build":   '<path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-5h6v5M9 10h.01M15 10h.01"/>',
    "check":   '<path d="M20 6 9 17l-5-5"/>',
    "doc":     '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    "first":   '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M12 11v5M9.5 13.5h5"/>',
}

def icon(name: str) -> str:
    return (f'<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg></span>')

# Fallback CSP for hosts that can't send headers (GitHub Pages). Cloudflare uses _headers.
# formsubmit.co delivers form emails; cloudflareinsights is Cloudflare Web Analytics (auto-injected by Cloudflare).
META_CSP = ("default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self'; "
            "img-src 'self' data:; font-src 'self'; connect-src 'self' https://formsubmit.co https://cloudflareinsights.com; "
            "form-action 'self' mailto:; base-uri 'self'; object-src 'none'; upgrade-insecure-requests")

def layout(meta: dict, body: str, slug: str) -> str:
    title = meta["title"]
    full_title = f"{title} | {SITE['name']}" if slug != "index.html" else f"{SITE['name']} | {title}"
    desc = meta["description"]
    canonical = SITE["url"] + ("/" if slug == "index.html" else f"/{slug}")
    nav = "\n".join(
        f'<a href="{href}"{" aria-current=\"page\"" if href == slug else ""}>{label}</a>' for href, label in NAV
    )
    robots = '<meta name="robots" content="noindex">' if meta.get("noindex") else ""
    jsonld = ""
    if slug == "index.html":
        jsonld = '<script type="application/ld+json">' + json.dumps({
            "@context": "https://schema.org", "@type": "ProfessionalService",
            "name": SITE["name"], "url": SITE["url"], "email": SITE["email"], "slogan": SITE["tagline"],
            "logo": SITE["url"] + "/assets/img/logo-mark.svg", "image": SITE["url"] + "/assets/img/og-image.png",
            "areaServed": ["Trinidad and Tobago", "Caribbean"],
            "telephone": SITE["tel"],
            "address": {"@type": "PostalAddress", "addressLocality": "Port of Spain", "addressCountry": "TT"},
            "founder": {"@type": "Person", "name": "Dwight Williams", "jobTitle": "Founder & Principal Consultant",
                        "image": SITE["url"] + "/assets/img/founder.jpg"},
            "sameAs": [SITE["instagram"]],
            "knowsAbout": ["Cybersecurity", "Risk management", "ISO 27001", "NIST CSF", "Open-source security", "Incident response"],
        }) + "</script>"
    year = datetime.date.today().year
    base = '<base href="/">\n' if slug == "404.html" else ""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
{base}<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="{META_CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>{full_title}</title>
<meta name="description" content="{desc}">
{robots}
<link rel="canonical" href="{canonical}">
<link rel="icon" href="assets/img/logo-mark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<meta name="theme-color" content="#060c18">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{SITE['name']}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{SITE['url']}/assets/img/og-image.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="assets/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css">
<link rel="stylesheet" href="assets/css/theme.css">
<script src="assets/js/main.js" defer></script>
{jsonld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="Sequora Security Solutions home">
      <img src="assets/img/logo-mark.svg" alt="" width="34" height="34">
      <span><span class="brand-name">SEQUORA</span><span class="brand-sub">SECURITY SOLUTIONS</span></span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span></span><span class="sr-only">Menu</span></button>
    <nav class="nav" id="site-nav" aria-label="Main">
      {nav}
      <a class="btn btn-ghost btn-sm" href="assessment.html"{' aria-current="page"' if slug == 'assessment.html' else ''}>Free assessment</a>
      <a class="btn btn-primary btn-sm" href="contact.html"{' aria-current="page"' if slug == 'contact.html' else ''}>Book a consultation</a>
    </nav>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html"><img src="assets/img/logo-mark.svg" alt="" width="34" height="34"><span><span class="brand-name">SEQUORA</span><span class="brand-sub">SECURITY SOLUTIONS</span></span></a>
        <p class="muted small footer-about">Affordable cybersecurity consulting, open-source security implementation and ongoing protection for businesses in Trinidad &amp; Tobago and the Caribbean.</p>
      </div>
      <div><h4>Company</h4><ul><li><a href="about.html">About</a></li><li><a href="industries.html">Industries</a></li><li><a href="contact.html">Contact</a></li><li><a href="privacy.html">Privacy</a></li></ul></div>
      <div><h4>What we do</h4><ul><li><a href="services.html">Services</a></li><li><a href="solutions.html">Security solutions</a></li><li><a href="assessment.html">Free assessment</a></li><li><a href="resources.html">Resources</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:{SITE['email']}">{SITE['email']}</a></li><li><a href="tel:{SITE['tel']}">{SITE['phone']}</a></li><li><a href="{SITE['whatsapp']}" rel="noopener" target="_blank">WhatsApp</a></li><li><a href="{SITE['instagram']}" rel="noopener" target="_blank">Instagram</a></li><li class="muted small">Port of Spain, Trinidad &amp; Tobago</li></ul></div>
    </div>
    <div class="footer-bottom"><span>&copy; {year} Sequora Security Solutions. {SITE['tagline']}</span><span>Framework names are used to describe alignment, not certification.</span></div>
  </div>
</footer>
</body>
</html>
"""

def render(text: str) -> str:
    text = re.sub(r"\{\{icon:(\w+)\}\}", lambda m: icon(m.group(1)), text)
    for k in ("email", "phone", "tel", "whatsapp", "city"):
        text = text.replace("{{" + k + "}}", SITE[k])
    return text

def main():
    pages = sorted(SRC.glob("*.html"))
    for p in pages:
        raw = p.read_text(encoding="utf-8")
        m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->\s*", raw, re.S)
        if not m:
            raise SystemExit(f"{p.name}: missing <!--meta {{...}} --> header")
        meta = json.loads(m.group(1))
        body = render(raw[m.end():])
        (ROOT / p.name).write_text(layout(meta, body, p.name), encoding="utf-8")
        print("built", p.name)

if __name__ == "__main__":
    main()
