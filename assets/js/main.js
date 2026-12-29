/* Sequora Security Solutions — site script
   Progressive enhancement only: every page's content is readable without JavaScript.
   Modules: nav · reveal · hero animation pausing · assessment · contact form */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // The previous site was one page with #routes (e.g. sequorasecurity.com/#services).
  // Send old links and bookmarks to the matching new page.
  var OLD_ROUTES = { about: 'about.html', services: 'services.html', solutions: 'solutions.html',
    maturity: 'resources.html#maturity', contact: 'contact.html', check: 'assessment.html', privacy: 'privacy.html' };
  var isHome = /(^\/$|\/index\.html$)/.test(location.pathname);
  var oldRoute = (location.hash || '').replace(/^#\/?/, '');
  if (isHome && OLD_ROUTES[oldRoute]) { location.replace(OLD_ROUTES[oldRoute]); return; }

  // Forms are sent to our own Cloudflare Worker (/api/contact, see /worker), which emails them
  // via Cloudflare Email Service. If the Worker isn't reachable, FormSubmit is tried as a backup.
  var NOTIFY_EMAILS = ['info@sequorasecurity.com', 'sequora.css@gmail.com'];
  var lastSent = {};
  function timeout(ms) {
    var c = 'AbortController' in window ? new AbortController() : null;
    if (c) setTimeout(function () { c.abort(); }, ms);
    return c ? c.signal : undefined;
  }
  // d = { kind: 'contact'|'assessment', subject, name, email, fields: {...}, ts, website }
  // Resolves { ok: true } or { ok: false, error: '...' } (error only when the visitor must fix something).
  function sendForm(d) {
    var now = Date.now();
    if (now - (lastSent[d.kind] || 0) < 30000) return Promise.resolve({ ok: false, error: 'Please wait 30 seconds before sending again.' });
    return fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: timeout(15000),
      body: JSON.stringify({ kind: d.kind, name: d.name, email: d.email, fields: d.fields, ts: d.ts, website: d.website || '' })
    }).then(function (r) {
      if (!(r.headers.get('Content-Type') || '').includes('application/json')) throw new Error('no worker');
      return r.json().then(function (j) {
        if (r.ok && j.ok) return { ok: true };
        if (r.status === 422 || r.status === 413) return { ok: false, error: j.error };
        throw new Error(j.error || 'worker error ' + r.status);
      });
    }).catch(function (e) {
      if (window.console) console.warn('Form worker unavailable (' + e.message + '); trying FormSubmit.');
      return formSubmitBackup(d);
    }).then(function (res) { if (res.ok) lastSent[d.kind] = now; return res; });
  }
  function formSubmitBackup(d) {
    var payload = Object.assign({ _subject: d.subject, _template: 'table', _captcha: 'false', Name: d.name, Email: d.email, _replyto: d.email }, d.fields);
    return Promise.all(NOTIFY_EMAILS.map(function (addr) {
      return fetch('https://formsubmit.co/ajax/' + addr, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload), signal: timeout(10000)
      }).then(function (r) { return r.json(); })
        .then(function (j) {
          var ok = String(j.success) === 'true';
          if (!ok && window.console) console.warn('FormSubmit [' + addr + ']: ' + (j.message || 'not accepted'));
          return ok;
        })
        .catch(function (e) { if (window.console) console.warn('FormSubmit [' + addr + ']: ' + e); return false; });
    })).then(function (res) { return { ok: res.some(Boolean) }; });
  }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initReveal();
    initHeroPause();
    initEmblemTilt();
    initArchitecture();
    initAssessment();
    initContact();
  });

  /* ---- Mobile navigation ------------------------------------------------ */
  function initNav() {
    var btn = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    function setOpen(open) {
      btn.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    }
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  }

  /* ---- Subtle reveal on scroll ----------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---- Pause hero animation when off-screen ---------------------------- */
  function initHeroPause() {
    var art = document.getElementById('emblem');
    if (!art || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      art.classList.toggle('paused', !entries[0].isIntersecting);
    }).observe(art);
  }

  /* ---- Hero emblem: subtle mouse-responsive depth (desktop, motion allowed) */
  function initEmblemTilt() {
    var em = document.getElementById('emblem');
    if (!em || reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var stage = em.querySelector('.emblem-stage'), raf = null, tx = 0, ty = 0;
    document.addEventListener('mousemove', function (e) {
      var r = em.getBoundingClientRect();
      tx = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 24;   // degrees
      ty = -((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 18;
      if (!raf) raf = requestAnimationFrame(function () {
        stage.style.setProperty('--rx', tx.toFixed(2) + 'deg');
        stage.style.setProperty('--ry', ty.toFixed(2) + 'deg');
        raf = null;
      });
    }, { passive: true });
  }

  /* ---- Interactive security architecture (tabs + 3D slab highlight) ----- */
  function initArchitecture() {
    var list = document.querySelector('.arch-list');
    if (!list) return;
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var slabs = document.querySelectorAll('.slab');
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      slabs.forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-layer') === tab.getAttribute('data-layer')); });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) select(t); });
      t.addEventListener('keydown', function (e) {
        var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
  }

  /* ---- Preliminary self-assessment (runs entirely in the browser) ------ */
  var ADVICE = {
    mfa: 'Turn on multi-factor authentication for email and all business accounts. It blocks most account takeovers.',
    backup: 'Set up automatic backups with one copy kept offline, and test a restore.',
    restore: 'Write down how you would recover your key systems, and test it once.',
    patch: 'Turn on automatic updates for Windows, browsers and business software.',
    av: 'Make sure every computer has endpoint protection, and that someone reviews its alerts.',
    firewall: 'Replace the ISP router with a business firewall and separate guest Wi-Fi.',
    accounts: 'Give every person their own account, use a password manager and remove leavers promptly.',
    admin: 'Remove administrator rights from everyday accounts.',
    training: 'Run a short phishing and payment-fraud awareness session for all staff.',
    payments: 'Verify every bank-detail change by phone on a known number, and require a second approver.',
    ir: 'Create a one-page incident plan: who to call, what to do first, and where backups are.',
    data: 'Map where sensitive client, patient and financial data lives and limit who can access it.'
  };

  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }

  function initAssessment() {
    var form = document.getElementById('assessment');
    if (!form) return;
    var last = null;
    var groups = Array.prototype.map.call(form.querySelectorAll('fieldset.q'), function (fs) {
      return fs.querySelector('input').name;
    });
    var bar = document.getElementById('progress-bar');
    var txt = document.getElementById('progress-text');
    var err = document.getElementById('quiz-error');
    var result = document.getElementById('result');

    function answered() {
      return groups.filter(function (n) { return form.querySelector('input[name="' + n + '"]:checked'); });
    }
    form.addEventListener('change', function () {
      var n = answered().length;
      bar.style.width = (n / groups.length * 100) + '%';
      txt.textContent = n + ' of ' + groups.length + ' answered';
      err.textContent = '';
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var missing = groups.filter(function (n) { return !form.querySelector('input[name="' + n + '"]:checked'); });
      if (missing.length) {
        err.textContent = 'Please answer all questions (' + missing.length + ' left).';
        var first = form.querySelector('input[name="' + missing[0] + '"]');
        first.closest('fieldset').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        first.focus({ preventScroll: true });
        return;
      }
      var total = 0, weak = [];
      groups.forEach(function (n) {
        var v = parseInt(form.querySelector('input[name="' + n + '"]:checked').value, 10);
        total += v;
        if (v < 2) weak.push({ key: n, v: v });
      });
      var score = Math.round(total / (groups.length * 2) * 100);
      weak.sort(function (a, b) { return a.v - b.v; });

      var level, cls;
      if (score < 45) { level = 'High risk. Several basic protections are missing. Attackers commonly exploit exactly these gaps.'; cls = 'low'; }
      else if (score < 75) { level = 'Moderate risk. You have some foundations, but important gaps remain.'; cls = 'mid'; }
      else { level = 'Lower risk. Good foundations. Focus on testing and verifying what you have.'; cls = 'high'; }

      document.getElementById('score-num').textContent = score;
      var sb = document.getElementById('score-bar');
      sb.className = 'bg-' + cls; sb.style.width = score + '%';
      var needle = document.getElementById('needle');
      if (needle) {
        needle.style.transform = 'rotate(-90deg)';
        requestAnimationFrame(function () { requestAnimationFrame(function () { needle.style.transform = 'rotate(' + (score * 1.8 - 90) + 'deg)'; }); });
      }
      var lv = document.getElementById('score-level');
      lv.className = 'mb-0 lvl-' + cls; lv.textContent = level;

      var list = document.getElementById('priorities');
      list.textContent = '';
      var top = weak.slice(0, 5);
      if (!top.length) {
        var li0 = document.createElement('li'); li0.textContent = 'Keep testing backups and incident plans, and consider a professional assessment to verify your answers.'; list.appendChild(li0);
      }
      top.forEach(function (w) { var li = document.createElement('li'); li.textContent = ADVICE[w.key]; list.appendChild(li); });

      last = {
        score: score, level: level, cls: cls,
        priorities: top.length ? top.map(function (w) { return ADVICE[w.key]; }) : ['Keep testing backups and incident plans, and consider a professional assessment to verify your answers.'],
        company: val('a-company'), industry: val('a-industry'), size: val('a-size')
      };

      form.hidden = true;
      result.classList.add('show');
      result.focus();
      result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });

    document.getElementById('pdf').addEventListener('click', function () { if (last) generatePdf(last, this); });
    document.getElementById('share').addEventListener('click', function () { if (last) shareResults(last, this); });

    document.getElementById('retake').addEventListener('click', function () {
      form.reset(); form.hidden = false; result.classList.remove('show');
      bar.style.width = '0'; txt.textContent = '0 of ' + groups.length + ' answered';
      form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---- Share assessment results (opt-in) ------------------------------ */
  var shareTs = Date.now();
  function shareResults(r, btn) {
    var st = document.getElementById('share-status');
    var name = val('s-name'), email = val('s-email');
    function say(t, k) { st.textContent = t; st.className = 'form-status' + (k ? ' ' + k : ''); }
    if (val('s-website')) { say('Thank you. Your results were sent.', 'ok'); return; }
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say('Please enter your name and a valid email so we can reply.', 'err'); return; }
    btn.disabled = true; say('Sending…');
    sendForm({
      kind: 'assessment', subject: 'New Sequora security check submission', name: name, email: email, ts: shareTs,
      fields: { Company: r.company || 'Not provided', Industry: r.industry || 'Not provided', Employees: r.size || 'Not provided',
        'Risk score': r.score + ' / 100', 'Risk level': r.level, Priorities: r.priorities.join(' | ') }
    }).then(function (res) {
      btn.disabled = false;
      say(res.ok ? 'Thank you. We have your results and will reply within one business day.'
                 : (res.error || 'We could not send your results. Please email info@sequorasecurity.com instead.'), res.ok ? 'ok' : 'err');
    });
  }

  /* ---- PDF report (jsPDF, self-hosted, loaded only when asked for) ------ */
  var jspdfLoading = null;
  function loadJsPdf() {
    if (window.jspdf) return Promise.resolve();
    if (!jspdfLoading) {
      jspdfLoading = new Promise(function (resolve, reject) {
        var sc = document.createElement('script');
        sc.src = 'assets/js/vendor/jspdf-4.2.1.umd.min.js';
        sc.onload = resolve; sc.onerror = function () { jspdfLoading = null; reject(); };
        document.head.appendChild(sc);
      });
    }
    return jspdfLoading;
  }

  function generatePdf(r, btn) {
    var label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Preparing PDF…';
    loadJsPdf().then(function () {
      var doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
      var W = 595.28, M = 48, y;
      var col = r.cls === 'low' ? [220, 70, 80] : r.cls === 'mid' ? [215, 150, 30] : [30, 160, 110];
      doc.setFillColor(6, 12, 24); doc.rect(0, 0, W, 92, 'F');
      doc.setFillColor(34, 211, 238); doc.circle(M + 8, 46, 6, 'F');
      doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.text('SEQUORA', M + 24, 44);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(163, 178, 200); doc.text('SECURITY SOLUTIONS', M + 24, 58);
      doc.setFontSize(9); doc.text('Preliminary Cyber Risk Snapshot', W - M, 44, { align: 'right' });
      doc.text(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), W - M, 58, { align: 'right' });
      y = 130;
      doc.setTextColor(15, 23, 42); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text(r.company || 'Your organisation', M, y); y += 18;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(100, 110, 125);
      var meta = [r.industry, r.size ? r.size + ' employees' : ''].filter(Boolean).join('  •  ');
      if (meta) doc.text(meta, M, y);
      y += 24;
      doc.setDrawColor(226, 232, 240); doc.setFillColor(248, 250, 252); doc.roundedRect(M, y, W - 2 * M, 92, 8, 8, 'FD');
      doc.setTextColor(col[0], col[1], col[2]); doc.setFont('helvetica', 'bold'); doc.setFontSize(40); doc.text(String(r.score), M + 22, y + 58);
      var sw = doc.getTextWidth(String(r.score));
      doc.setFontSize(10); doc.setTextColor(100, 110, 125); doc.setFont('helvetica', 'normal');
      doc.text('/ 100', M + 26 + sw, y + 58);
      doc.setFillColor(226, 232, 240); doc.roundedRect(M + 150, y + 24, W - 2 * M - 172, 8, 4, 4, 'F');
      doc.setFillColor(col[0], col[1], col[2]); doc.roundedRect(M + 150, y + 24, Math.max(8, (W - 2 * M - 172) * r.score / 100), 8, 4, 4, 'F');
      doc.setTextColor(30, 41, 59); doc.setFontSize(10);
      doc.text(doc.splitTextToSize(r.level, W - 2 * M - 172), M + 150, y + 52);
      y += 120;
      doc.setTextColor(15, 23, 42); doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text('Your top priorities', M, y); y += 20;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(51, 65, 85);
      r.priorities.forEach(function (t, i) {
        var lines = doc.splitTextToSize(t, W - 2 * M - 24);
        doc.setTextColor(14, 116, 144); doc.text(String(i + 1) + '.', M, y);
        doc.setTextColor(51, 65, 85); doc.text(lines, M + 20, y);
        y += lines.length * 14 + 8;
      });
      y += 12;
      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(15, 23, 42); doc.text('Next step', M, y); y += 18;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(51, 65, 85);
      doc.text(doc.splitTextToSize('Book a professional security assessment to verify these results against your actual systems: www.sequorasecurity.com/contact.html · info@sequorasecurity.com · +1 (868) 686-0404', W - 2 * M), M, y);
      doc.setDrawColor(226, 232, 240); doc.line(M, 790, W - M, 790);
      doc.setFontSize(8); doc.setTextColor(120, 130, 145);
      doc.text(doc.splitTextToSize('This preliminary self-assessment is based only on the answers provided and is not a professional security assessment. Sequora Security Solutions · Securing Tomorrow, Today!', W - 2 * M), M, 805);
      doc.save('Sequora-Risk-Snapshot.pdf');
    }).catch(function () {
      var st = document.getElementById('share-status');
      st.textContent = 'The PDF could not be created. Please try again.'; st.className = 'form-status err';
    }).then(function () { btn.disabled = false; btn.textContent = label; });
  }

  /* ---- Contact form ----------------------------------------------------
     Sends through sendForm (Worker, then FormSubmit backup). If both fail,
     falls back to the visitor's email app with the message prefilled. */
  function initContact() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var status = document.getElementById('form-status');
    var msg = document.getElementById('message');
    var count = document.getElementById('count');
    var EMAIL = 'info@sequorasecurity.com';
    document.getElementById('ts').value = String(Date.now());

    var topic = new URLSearchParams(location.search).get('topic');
    if (topic && form.elements.topic.querySelector('option[value="' + topic + '"]')) form.elements.topic.value = topic;

    msg.addEventListener('input', function () { count.textContent = msg.value.length; });

    // Basic checks before anything leaves the browser.
    var SENSITIVE = /(password|passwd|pwd)\s*[:=]|\b\d{13,19}\b/i;

    function setStatus(text, kind) { status.textContent = text; status.className = 'form-status' + (kind ? ' ' + kind : ''); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('');
      if (!form.checkValidity()) {
        var bad = form.querySelector(':invalid');
        setStatus('Please complete the highlighted field: ' + (form.querySelector('label[for="' + bad.id + '"]') || {}).textContent, 'err');
        bad.focus();
        return;
      }
      if (SENSITIVE.test(msg.value)) {
        setStatus('Your message looks like it may contain a password or card number. Please remove it before sending.', 'err');
        msg.focus();
        return;
      }
      // Bots fill the hidden field or submit instantly: pretend success, send nothing.
      if (form.elements.website.value || Date.now() - Number(form.elements.ts.value) < 3000) {
        form.reset(); setStatus('Thank you. Your enquiry was sent.', 'ok'); return;
      }
      var data = {
        name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), company: form.elements.company.value.trim(),
        topic: form.elements.topic.options[form.elements.topic.selectedIndex].text, message: msg.value.trim()
      };
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; setStatus('Sending…');

      sendForm({
        kind: 'contact', subject: 'New Sequora contact form submission', name: data.name, email: data.email,
        ts: form.elements.ts.value, website: form.elements.website.value,
        fields: { Company: data.company || 'Not provided', Topic: data.topic, Message: data.message }
      }).then(function (res) {
        if (res.error) { setStatus(res.error, 'err'); btn.disabled = false; return; }
        if (res.ok) {
          form.reset(); count.textContent = '0';
          document.getElementById('ts').value = String(Date.now());
          setStatus('Thank you. Your enquiry was sent and we will reply within one business day.', 'ok');
        } else mailtoFallback(data);
        btn.disabled = false;
      });
    });

    function mailtoFallback(d) {
      var body = 'Name: ' + d.name + '\nCompany: ' + d.company + '\nTopic: ' + d.topic + '\n\n' + d.message;
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Website enquiry: ' + d.topic) + '&body=' + encodeURIComponent(body);
      setStatus('Your email app should open with your message ready to send.', 'ok');
    }
  }
})();
