(function(){
  "use strict";

  const NAV = [
    {id:'home',label:'Home'},{id:'about',label:'About'},{id:'services',label:'Services'},
    {id:'solutions',label:'Solutions'},{id:'maturity',label:'Maturity Model'},
    {id:'contact',label:'Contact'},
  ];
  const FOOTER_SERVICES = ['Risk & vulnerability assessments','Compliance readiness','Open source infrastructure','Security awareness training','Incident response planning','Security strategy'];
  const TRUST = ['Critical infrastructure experience','Data Protection Act and ISO 27001','Engagements sized for SMEs','Local, on the ground T&T support'];

  const OUTCOMES = [
    {t:'Reduce ransomware and breach risk',d:'We close the gaps attackers exploit most, before they cost you downtime or a ransom demand.',icon:'shield'},
    {t:'Improve compliance readiness',d:'Move toward Data Protection Act, ISO 27001 and NIST expectations with a clear, prioritized plan.',icon:'doc'},
    {t:'Strengthen customer trust',d:'Show clients, partners and regulators that their data is handled responsibly.',icon:'trust'},
    {t:'Raise your security maturity',d:'Progress from reactive fixes to a measured, managed program that keeps improving over time.',icon:'grow'},
    {t:'Protect critical operations',d:'Keep the systems your business depends on available, recoverable and resilient.',icon:'pulse'},
    {t:'Support cyber insurance requirements',d:'Put the controls and documentation in place that insurers increasingly require.',icon:'umbrella'},
  ];

  const TT_ADV = [
    {t:'Data Protection Act alignment',d:'Practical steps toward the obligations set out in T&T\u2019s Data Protection Act.'},
    {t:'CBTT guidance familiarity',d:'Awareness of what is expected of regulated financial institutions.'},
    {t:'Caribbean business knowledge',d:'Advice shaped by how local organizations actually operate day to day.'},
    {t:'Local, responsive support',d:'Same time zone, reachable by phone, email or WhatsApp, and accountable.'},
    {t:'Regional compliance expertise',d:'International frameworks translated for the T&T and wider Caribbean context.'},
    {t:'Independent, vendor neutral advice',d:'Recommendations made in your interest, never to sell you a product.'},
  ];

  const PROOF = [
    {label:'METHODOLOGY',title:'Structured, framework driven assessments',note:'The same disciplined process behind every recommendation we make.',icon:'user'},
    {label:'FRAMEWORK ALIGNMENT',title:'ISO 27001 &middot; NIST CSF &middot; Data Protection Act',note:'Recognized standards, applied to your specific context.',icon:'doc'},
    {label:'CONFIDENTIALITY',title:'Nondisclosure by default',note:'Client identities and findings are never shared without written consent.',icon:'trust'},
  ];

  const STATS = [
    {v:6,suffix:'',label:'Core service areas'},
    {v:5,suffix:'',label:'Stage security lifecycle'},
    {v:4,suffix:'',label:'Frameworks we align to'},
    {v:1,suffix:'',label:'Business day to first reply'},
  ];

  const WHY = [
    {t:'Local Trinidad and Tobago expertise',d:'A team that works inside the local regulatory and business reality, not a global template applied from abroad.',icon:'map'},
    {t:'Enterprise level experience',d:'Our team brings experience from protecting critical infrastructure and enterprise environments.',icon:'shield'},
    {t:'Practical, prioritized recommendations',d:'Clear next steps ranked by impact: advice your team can actually act on, not a 200 page report.',icon:'doc'},
    {t:'Affordable security leadership',d:'CISO level guidance through flexible engagements, without the cost of a full time hire.',icon:'scale'},
    {t:'Regulatory understanding',d:'Data Protection Act, CBTT guidance, ISO 27001 and NIST: the standards that matter here.',icon:'lock'},
    {t:'Senior-led team',d:'A senior consultant leads every engagement, backed by specialists matched to your needs. Responsive and accountable.',icon:'user'},
  ];

  const CREDS = ['Framework aligned: ISO 27001, NIST CSF, Data Protection Act','Independent, vendor neutral recommendations','Confidential handling of every engagement','Clear, board ready reporting on every assessment'];
  const DIFFERENTIATORS = [
    {t:'Business first, not tool first',d:'We start with what your organization does and what it stands to lose, then recommend controls to match.',icon:'shield'},
    {t:'Right sized for your budget',d:'Recommendations scale from a single assessment to a full program, so cost never blocks getting started.',icon:'scale'},
    {t:'Standards you can point to',d:'Every recommendation traces back to ISO 27001, NIST CSF, the Data Protection Act or CBTT guidance.',icon:'doc'},
    {t:'Straight answers, not sales pressure',d:'If a control is not needed yet, we say so. Our advice is built to earn trust, not to upsell.',icon:'trust'},
  ];

  const APPROACH = [
    {k:'Identify',d:'Map assets, data and exposure'},
    {k:'Protect',d:'Deploy safeguards & controls'},
    {k:'Detect',d:'Continuous threat monitoring'},
    {k:'Respond',d:'Contain and remediate fast'},
    {k:'Improve',d:'Mature the program over time'},
  ];

  const SERVICES = [
    {n:'01',title:'Risk and Vulnerability Assessments',tag:'ASSESS',
     challenge:'You cannot protect what you cannot see, and right now you do not know where you are exposed.',
     solution:'A structured risk assessment, security audit and vulnerability assessment covering your people, processes and systems.',
     outcome:'A clear, prioritized picture of your risks, with the highest impact fixes identified first.',
     items:['Cybersecurity risk assessments','Security audits','Vulnerability assessments','Prioritized remediation plan']},
    {n:'02',title:'Compliance and Regulatory Readiness',tag:'COMPLY',
     challenge:'Regulators, clients and insurers expect standards you do not have time to decode on your own.',
     solution:'Readiness work aligned to the T&T Data Protection Act, CBTT guidance, ISO 27001 and the NIST Cybersecurity Framework.',
     outcome:'A defensible compliance position, backed by documentation you can show with confidence.',
     items:['Data Protection Act alignment','ISO 27001 advisory','NIST CSF alignment','Compliance readiness reviews']},
    {n:'03',title:'Open Source Infrastructure Implementation',tag:'IMPLEMENT',
     challenge:'Commercial security tooling can be expensive, and off the shelf platforms rarely fit a growing business exactly.',
     solution:'We design, deploy and harden open source security infrastructure: firewalls, intrusion detection, log management and monitoring stacks, configured for your environment.',
     outcome:'Enterprise grade protection built on proven open source tools, without vendor lock in or licensing costs that scale against you.',
     items:['Firewall and IDS / IPS deployment','SIEM and log management setup','Network segmentation and hardening','Documentation and staff handover']},
    {n:'04',title:'Security Awareness Training',tag:'PEOPLE',
     challenge:'Most breaches start with one person clicking the wrong thing.',
     solution:'Practical, role aware training that helps staff recognize phishing attempts and handle data safely.',
     outcome:'A workforce that becomes your first line of defence rather than your weakest link.',
     items:['Phishing awareness','Safe data handling','Role based guidance','Security aware culture']},
    {n:'05',title:'Incident Response Planning',tag:'RESPOND',
     challenge:'When something goes wrong, hesitation is what makes it worse.',
     solution:'A practical incident response plan that sets out who does what, who to call and how to recover.',
     outcome:'Faster containment, less downtime and a calmer team under pressure.',
     items:['Incident response plan','Roles and escalation paths','Recovery playbooks','Tabletop guidance']},
    {n:'06',title:'Security Strategy and Program Development',tag:'STRATEGY',
     challenge:'Security feels like a pile of disconnected tools instead of a coherent plan.',
     solution:'A security program built from the ground up, covering policies, governance and a roadmap matched to your size and sector.',
     outcome:'A coherent program that matures over time and genuinely supports the business.',
     items:['Security policies and governance','Risk management framework','Security roadmap','Managed security consulting']},
  ];

  const FEATURED_SERVICE_POINTS = ['Open source firewall and IDS / IPS deployment','Centralized log management and SIEM setup','Network segmentation and hardening','Full documentation and staff handover'];

  const INDUSTRIES = [
    {name:'Banking and Finance',desc:'Reduce cyber and operational risk across every transaction, aligned to CBTT guidelines.',tag:'CBTT aligned',metric:'Transaction trust'},
    {name:'Government and Public Sector',desc:'Improve security maturity, resilience and compliance for public facing services.',tag:'Resilience',metric:'Public sector grade'},
    {name:'Energy and Utilities',desc:'Protect operational technology and the services the country depends on.',tag:'OT security',metric:'Continuity of service'},
    {name:'Healthcare',desc:'Protect patient information and critical clinical systems under the Data Protection Act.',tag:'Data Protection Act',metric:'Patient data integrity'},
    {name:'Retail and Hospitality',desc:'Secure payment data and guest information without slowing the business down.',tag:'PCI minded',metric:'Customer confidence'},
    {name:'Education',desc:'Protect student records and campus systems while keeping IT teams lean and focused.',tag:'Data privacy',metric:'Student data protection'},
    {name:'Manufacturing and Logistics',desc:'Secure production systems and supply chain data without disrupting operations.',tag:'Operational continuity',metric:'Supply chain resilience'},
    {name:'Small Businesses',desc:'Affordable cybersecurity without enterprise cost or complexity, sized to fit your business.',tag:'SME ready',metric:'Defense that fits'},
  ];

  const FRAMEWORKS = ['ISO 27001','NIST CSF','T&T Data Protection Act','CBTT Guidelines','TT-CSIRT'];

  const FAQ = [
    {q:'Do you work with small businesses, or only large companies?',a:'Both. Sequora exists to bring enterprise grade security thinking to organizations of every size, at pricing that works for SMEs. Many engagements start with a single assessment for a small team.'},
    {q:'Do you help with Data Protection Act compliance?',a:'Yes. We build security programs aligned to the T&T Data Protection Act, CBTT guidelines for financial institutions, and international frameworks such as ISO 27001 and NIST, translated into practical steps for your business.'},
    {q:'How does an engagement start?',a:'Usually with a security assessment: a structured review of where you stand today, delivered as a clear report your management team can act on. From there we agree a prioritized roadmap.'},
    {q:'Do you offer ongoing support?',a:'Yes. We offer ongoing security partnerships that give you continuous oversight and support without the cost of a full time hire. It is ideal for organizations that need continuous guidance but are not ready to build an in house team.'},
    {q:'Do you serve businesses in Tobago as well as Trinidad?',a:'Yes. We work with organizations across both islands, either on site or remotely, and can travel to Tobago for larger engagements.'},
  ];

  const INDUSTRY_OPTIONS = ['Healthcare / Medical','Finance / Accounting','Legal / Law Firm','Retail / E-commerce','Startup / Technology','Government / Public Sector','Other'];
  const EMPLOYEE_OPTIONS = ['1\u201310','11\u201350','51\u2013200','200+'];
  const CHALLENGES = ['No documented security policies','Backups are irregular or untested','Limited staff security training','No threat monitoring in place','Outdated or unpatched systems','No incident response plan','We handle sensitive customer data','Remote or hybrid workforce','No multi factor authentication','Weak or shared password practices','Unmanaged third party or vendor access','Previous security incident or breach','No formal cybersecurity budget','Unclear compliance requirements'];
  const SERVICE_OPTIONS = ['Risk & Vulnerability Assessment','Compliance & Regulatory Readiness','Open Source Infrastructure Implementation','Security Awareness Training','Incident Response Planning','Security Strategy & Program Development','Not sure yet, need guidance'];

  const MATURITY = [
    {n:'01',name:'Initial',desc:'Security is ad hoc and reactive, with no formal structure. Protection depends on individual effort rather than process.',points:['No formal security policy','Antivirus only, if any','Backups inconsistent or untested','No defined ownership of security']},
    {n:'02',name:'Basic Protection',desc:'Essential safeguards are in place, but the posture is still reactive with limited visibility into threats.',points:['Antivirus and basic firewall','Backups done on an ad hoc basis','Password policy','Limited monitoring']},
    {n:'03',name:'Security Foundation',desc:'Documented policies and a structured approach are established. Risks are identified and prioritized.',points:['Security policies defined','Risk register maintained','Regular patching','Staff awareness training']},
    {n:'04',name:'Managed Security',desc:'Monitoring and response become proactive. Security is measured and continuously managed.',points:['Continuous monitoring','Incident response plan','Vulnerability management','Access governance']},
    {n:'05',name:'Security Optimization',desc:'A mature, optimized program where security actively drives business resilience and trust.',points:['Threat intelligence','Automated detection and response','Compliance maturity','Continuous improvement']},
  ];

  const NOTIFY_EMAILS = ['sequora.css@gmail.com','info@sequorasecurity.com'];

  // Spam protection: bots fill the hidden honeypot field; people never see it.
  // Also allow each form to send at most once every 30 seconds per page load.
  const lastSentAt = {};
  function looksLikeBot(){
    return Array.prototype.some.call(document.querySelectorAll('.hp-input'), i=>i.value.trim()!=='');
  }

  // Resolves to 'sent', 'bot', 'throttled' or 'failed'. 'sent' means at least one inbox accepted it.
  async function sendEmailNotification(subject, fields){
    if(looksLikeBot()) return 'bot';
    const now = Date.now();
    if(now - (lastSentAt[subject]||0) < 30000) return 'throttled';
    const payload = Object.assign({_subject:subject, _template:'table', _captcha:'false', _honey:''}, fields);
    const results = await Promise.all(NOTIFY_EMAILS.map(async addr=>{
      try{
        const ctrl = ('AbortController' in window) ? new AbortController() : null;
        const timer = ctrl ? setTimeout(()=>ctrl.abort(), 15000) : null;
        const res = await fetch('https://formsubmit.co/ajax/'+addr, {
          method:'POST',
          headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify(payload),
          signal: ctrl ? ctrl.signal : undefined
        });
        if(timer) clearTimeout(timer);
        if(!res.ok) return false;
        const j = await res.json().catch(()=>({}));
        return String(j.success) === 'true';
      }catch(_){ return false; }
    }));
    const ok = results.some(Boolean);
    if(ok) lastSentAt[subject] = now;
    return ok ? 'sent' : 'failed';
  }

  function sendAssessmentEmail(r){
    sendEmailNotification('New Sequora security check submission', {
      'Company': r.company || 'Not provided',
      'Industry': r.industry || 'Not provided',
      'Employees': r.employees || 'Not provided',
      'Risk score': r.score+' / 100',
      'Risk tier': r.tier,
      'Recommended maturity target': r.level,
      'Selected challenges': (r.challenges&&r.challenges.length)? r.challenges.join(', ') : 'None selected',
    });
  }

  function sendContactEmail(fields){
    return sendEmailNotification('New Sequora contact form submission', fields);
  }

  const state = { page:'home', challenges:[], result:null, activeLevel:1, statsRun:false };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel,root)=> (root||document).querySelector(sel);
  const el = (tag,attrs,html)=>{
    const n=document.createElement(tag);
    if(attrs) for(const k in attrs){ if(k==='style') n.style.cssText=attrs[k]; else if(k==='class') n.className=attrs[k]; else n.setAttribute(k,attrs[k]); }
    if(html!=null) n.innerHTML=html;
    return n;
  };
  const esc = (s)=> String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const check = (color)=> '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M3.5 7.6l2.3 2.2L11 4.4" stroke="'+(color||'var(--accent)')+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const ICONS = {
    shield:'<polygon points="11,2 19,5.5 19,11 11,20 3,11 3,5.5" fill="none" stroke="var(--accent)" stroke-width="1.4"/><path d="M7.5 10.5l2.2 2.2 4.3-4.3" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    chat:'<rect x="2.5" y="3.5" width="17" height="12" rx="3" fill="none" stroke="var(--accent)" stroke-width="1.4"/><path d="M7 18l3-2.5" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/><path d="M6.5 8h9M6.5 11h6" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>',
    map:'<path d="M8 3L3 5v14l5-2 6 2 5-2V3l-5 2-6-2z" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 3v14M14 5v14" stroke="var(--accent)" stroke-width="1.4"/>',
    scale:'<path d="M11 3v16M5 19h12" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/><path d="M11 6L5 8l2 4a2.4 2.4 0 01-4 0l2-4M11 6l6 2-2 4a2.4 2.4 0 004 0l-2-4" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/>',
    user:'<circle cx="11" cy="7.5" r="3.4" fill="none" stroke="var(--accent)" stroke-width="1.4"/><path d="M4.5 18a6.5 6.5 0 0113 0" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>',
    doc:'<path d="M6 2.5h6l4 4V19a1 1 0 01-1 1H6a1 1 0 01-1-1V3.5a1 1 0 011-1z" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 2.5v4h4M7.5 12h7M7.5 15h5" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>',
    lock:'<rect x="4.5" y="9" width="13" height="9" rx="2" fill="none" stroke="var(--accent)" stroke-width="1.4"/><path d="M7.5 9V7a3.5 3.5 0 017 0v2" fill="none" stroke="var(--accent)" stroke-width="1.4"/><circle cx="11" cy="13.5" r="1.3" fill="var(--accent)"/>',
    pulse:'<path d="M2.5 11h4l2-5 3 9 2-4h4" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    trust:'<path d="M11 2l7 3v5c0 5-3.4 8-7 9-3.6-1-7-4-7-9V5l7-3z" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/><circle cx="11" cy="9.5" r="1.8" fill="var(--accent)"/><path d="M11 11.3V14" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>',
    grow:'<path d="M3 17l5-5 3 3 6-7" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 8h3v3" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    umbrella:'<path d="M11 3a8 8 0 018 8H3a8 8 0 018-8z" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 3V2M11 11v6a2 2 0 002 2" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>',
  };

  let io=null;
  function setupReveal(){
    if(reduceMotion){ document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')); return; }
    io=new IntersectionObserver((entries)=>{
      let d=0;
      entries.forEach(en=>{
        if(en.isIntersecting){
          const t=en.target;
          // Stagger items revealed together, capped so long lists don't lag,
          // then clear the delay so later hover effects respond instantly.
          t.style.transitionDelay=(Math.min(d,6)*50)+'ms'; d++;
          t.classList.add('in');
          t.addEventListener('transitionend', ()=>{ t.style.transitionDelay=''; }, {once:true});
          io.unobserve(t);
          if(t.id==='stats-band' || t.querySelector('#stats-band')) runStats();
        }
      });
    },{threshold:.12, rootMargin:'0px 0px -8% 0px'});
  }
  function observePage(pageEl){
    if(reduceMotion || !io) return;
    pageEl.querySelectorAll('.reveal:not(.in)').forEach(e=>io.observe(e));
  }

  function runStats(){
    if(state.statsRun) return; state.statsRun=true;
    document.querySelectorAll('[data-count]').forEach(node=>{
      const target=parseFloat(node.getAttribute('data-count'));
      const pre=node.getAttribute('data-pre')||''; const suf=node.getAttribute('data-suf')||'';
      if(reduceMotion){ node.textContent=pre+target+suf; return; }
      const start=performance.now(), dur=1300;
      const step=(t)=>{ const p=Math.min(1,(t-start)/dur); const e=1-Math.pow(1-p,3); node.textContent=pre+Math.round(e*target)+suf; if(p<1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  const PAGE_IDS = Array.prototype.map.call(document.querySelectorAll('.page'), p=>p.getAttribute('data-page'));
  const PAGE_TITLES = {home:'Cybersecurity Consultant in Trinidad & Tobago', about:'About', services:'Services', solutions:'Solutions by Industry', maturity:'Security Maturity Model', check:'Free Security Check', contact:'Contact', privacy:'Privacy Policy'};
  function pageFromHash(){
    const h = (location.hash||'').replace(/^#\/?/,'');
    return PAGE_IDS.indexOf(h) >= 0 ? h : 'home';
  }
  function go(id, fromHistory){
    if(PAGE_IDS.indexOf(id) < 0) id = 'home';
    if(!fromHistory && id !== state.page){
      const url = id === 'home' ? location.pathname + location.search : '#' + id;
      try{ history.pushState({page:id}, '', url); }catch(_){}
    }
    document.title = (PAGE_TITLES[id] || 'Sequora') + (id === 'home' ? ' | Sequora Security Solutions' : ' | Sequora Security');
    state.page=id;
    document.querySelectorAll('.page').forEach(p=> p.classList.toggle('is-active', p.getAttribute('data-page')===id));
    renderNav();
    closeMobile();
    if(id==='maturity') renderMaturity();
    const active=document.querySelector('.page.is-active');
    if(active) observePage(active);
    try{ window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}); }catch(e){ window.scrollTo(0,0); }
    manageCanvas();
  }

  function renderNav(){
    const wrap=$('#nav-links'); wrap.innerHTML='';
    NAV.forEach(item=>{
      const b=el('button',{class:'nav-link'+(state.page===item.id?' active':'')});
      b.appendChild(document.createTextNode(item.label));
      if(state.page===item.id) b.appendChild(el('span',{class:'underline'}));
      b.addEventListener('click',()=>go(item.id));
      wrap.appendChild(b);
    });
    const mm=$('#mobile-menu'); mm.innerHTML='';
    NAV.forEach(item=>{
      const b=el('button',{class:state.page===item.id?'active':''}, esc(item.label));
      b.addEventListener('click',()=>go(item.id));
      mm.appendChild(b);
    });
    const cta=el('button',{class:'menu-cta'},'Book a free consultation');
    cta.addEventListener('click',()=>go('contact'));
    mm.appendChild(cta);
  }

  let mobileOpen=false;
  function openMobile(){ mobileOpen=true; $('#mobile-menu').style.display='flex'; $('#burger').setAttribute('aria-expanded','true'); $('#burger').setAttribute('aria-label','Close menu'); $('#burger-path').setAttribute('d','M4 4l12 12M16 4L4 16'); }
  function closeMobile(){ mobileOpen=false; $('#mobile-menu').style.display='none'; $('#burger').setAttribute('aria-expanded','false'); $('#burger').setAttribute('aria-label','Open menu'); $('#burger-path').setAttribute('d','M3 6h14M3 10h14M3 14h14'); }

  function renderTrust(){
    const g=$('#trust-grid'); if(!g) return; g.innerHTML='';
    TRUST.forEach(t=> g.appendChild(el('span',{},
      '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.2l3 2.8L11.5 4" stroke="var(--accent)" stroke-width="1.6"/></svg>'+esc(t))));
  }

  function renderStats(){
    const g=$('#stats-band'); if(!g) return; g.innerHTML='';
    STATS.forEach(s=> g.appendChild(el('div',{class:'stat'},
      '<div class="stat-v" data-count="'+s.v+'" data-pre="'+(s.prefix||'')+'" data-suf="'+(s.suffix||'')+'">'+(reduceMotion?(s.prefix||'')+s.v+(s.suffix||''):'0')+'</div>'+
      '<div class="stat-l">'+esc(s.label)+'</div>')));
  }

  const pad2=(i)=> (i<9?'0':'')+(i+1);
  function textItem(n,t,d){
    return el('div',{class:'item'},'<span class="n">'+n+'</span><h3>'+t+'</h3><p>'+esc(d)+'</p>');
  }

  function renderWhy(){
    const g=$('#why-grid'); if(!g) return; g.innerHTML='';
    WHY.forEach(w=> g.appendChild(el('div',{},'<h3>'+esc(w.t)+'</h3><p>'+esc(w.d)+'</p>')));
  }

  function renderCreds(){
    const g=$('#creds-list'); if(!g) return; g.innerHTML='';
    CREDS.forEach(c=> g.appendChild(el('li',{},esc(c))));
  }

  function renderDifferentiators(){
    const g=$('#differentiators-grid'); if(!g) return; g.innerHTML='';
    DIFFERENTIATORS.forEach((w,i)=> g.appendChild(textItem(pad2(i),esc(w.t),w.d)));
  }

  function renderServicesPreview(){
    const g=$('#services-preview'); if(!g) return; g.innerHTML='';
    SERVICES.forEach(s=>{
      const b=el('button',{class:'svc-row','aria-label':s.title+', view services'},
        '<span class="n">'+esc(s.n)+'</span>'+
        '<span class="t">'+esc(s.title)+'</span>'+
        '<span class="d">'+esc(s.outcome)+'</span>'+
        '<span class="arr" aria-hidden="true">&rarr;</span>');
      b.addEventListener('click',()=>go('services'));
      g.appendChild(b);
    });
  }

  function renderApproach(targetId){
    const g=$('#'+targetId); if(!g) return; g.innerHTML='';
    APPROACH.forEach((a,i)=> g.appendChild(el('div',{class:'step'},
      '<span class="n">'+pad2(i)+'</span><h3>'+esc(a.k)+'</h3><p>'+esc(a.d)+'</p>')));
  }

  function renderServicesFull(){
    const g=$('#services-full'); if(!g) return; g.innerHTML='';
    SERVICES.forEach(s=>{
      g.appendChild(el('article',{class:'svc-block'},
        '<div><span class="n">'+esc(s.n)+'</span><h3>'+esc(s.title)+'</h3></div>'+
        '<div class="svc-cols">'+
          '<div><h4>The challenge</h4><p>'+esc(s.challenge)+'</p></div>'+
          '<div><h4>What we do</h4><p>'+esc(s.solution)+'</p></div>'+
          '<div><h4>The outcome</h4><p>'+esc(s.outcome)+'</p></div>'+
          '<div class="svc-items">'+s.items.map(it=>'<span>'+esc(it)+'</span>').join('')+'</div>'+
        '</div>'));
    });
    const vp=$('#featured-service-points'); if(!vp) return; vp.innerHTML='';
    FEATURED_SERVICE_POINTS.forEach(p=> vp.appendChild(el('li',{},esc(p))));
  }

  function renderOutcomes(){
    const g=$('#outcomes-grid'); if(!g) return; g.innerHTML='';
    OUTCOMES.forEach((o,i)=> g.appendChild(textItem(pad2(i),esc(o.t),o.d)));
  }

  function renderTT(){
    const g=$('#tt-grid'); if(!g) return; g.innerHTML='';
    TT_ADV.forEach((a,i)=> g.appendChild(textItem(pad2(i),esc(a.t),a.d)));
  }

  function renderProof(){
    const g=$('#proof-grid'); if(!g) return; g.innerHTML='';
    PROOF.forEach((p,i)=> g.appendChild(textItem(pad2(i),p.title,p.note)));
  }

  function renderHomeFrameworks(){
    const fr=$('#home-frameworks'); if(!fr) return; fr.innerHTML='';
    FRAMEWORKS.forEach(f=> fr.appendChild(el('span',{},esc(f))));
  }

  function renderIndustries(){
    const g=$('#industries-grid'); if(!g) return; g.innerHTML='';
    INDUSTRIES.forEach(ind=> g.appendChild(el('div',{class:'ind'},
      '<h3>'+esc(ind.name)+'</h3><p>'+esc(ind.desc)+'</p>'+
      '<div class="meta"><span>'+esc(ind.tag)+'</span><span>'+esc(ind.metric)+'</span></div>')));
    const fr=$('#frameworks'); if(!fr) return; fr.innerHTML='';
    FRAMEWORKS.forEach(f=> fr.appendChild(el('span',{},esc(f))));
  }

  function renderFaq(){
    const g=$('#faq-list'); if(!g) return; g.innerHTML='';
    FAQ.forEach((f,i)=>{
      const item=el('div',{class:'faq-item'});
      const btn=el('button',{class:'faq-q','aria-expanded':'false','aria-controls':'faq-a-'+i});
      btn.innerHTML='<span>'+esc(f.q)+'</span><span class="faq-icon" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.5"/></svg></span>';
      const ans=el('div',{class:'faq-a',id:'faq-a-'+i}); ans.appendChild(el('div',{},'<p>'+esc(f.a)+'</p>'));
      btn.addEventListener('click',()=>{
        const open=item.classList.toggle('open');
        btn.setAttribute('aria-expanded', open?'true':'false');
        ans.style.maxHeight = open ? (ans.scrollHeight+20)+'px' : '0px';
      });
      item.appendChild(btn); item.appendChild(ans); g.appendChild(item);
    });
  }

  function renderMaturity(){
    const al=state.activeLevel;
    $('#maturity-progress').style.width=(al/5*100).toFixed(0)+'%';
    const cards=$('#maturity-cards'); cards.innerHTML='';
    MATURITY.forEach((m,i)=>{
      const active=al===i+1;
      const b=el('button',{class:'mat-card'+(active?' active':''),'aria-pressed':active?'true':'false'},
        '<span class="lvl">Level '+(i+1)+'</span><span class="nm">'+esc(m.name)+'</span>');
      b.addEventListener('click',()=>{ state.activeLevel=i+1; renderMaturity(); });
      cards.appendChild(b);
    });
    const m=MATURITY[al-1];
    $('#maturity-detail').innerHTML=
      '<div>'+
        '<p class="label"><span class="num">'+m.n+'</span>Level '+al+' of 5</p>'+
        '<h2 style="margin-bottom:16px;">'+esc(m.name)+'</h2>'+
        '<p class="body" style="margin-bottom:28px;">'+esc(m.desc)+'</p>'+
        '<button data-go="check" class="btn">Find out where you stand</button>'+
      '</div>'+
      '<div><p class="sublabel">What it typically looks like</p><ul class="ticks" style="border-bottom:1px solid var(--rule);">'+m.points.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div>';
  }

  function populateSelect(sel, options, placeholder, suffix){
    sel.innerHTML='';
    const o0=el('option',{value:''}); o0.textContent=placeholder; sel.appendChild(o0);
    options.forEach(opt=>{ const o=el('option',{value:opt}); o.textContent=opt+(suffix||''); sel.appendChild(o); });
  }
  function renderRiskForm(){
    populateSelect($('#rf-industry'), INDUSTRY_OPTIONS, 'Select industry\u2026','');
    populateSelect($('#rf-employees'), EMPLOYEE_OPTIONS, 'Select size\u2026',' employees');
    const wrap=$('#rf-challenges'); wrap.innerHTML='';
    CHALLENGES.forEach(c=>{
      const lab=el('label',{class:'check-box'});
      const cb=el('input',{type:'checkbox'}); cb.style.cssText='width:16px;height:16px;accent-color:var(--accent);cursor:pointer;flex:none;';
      cb.checked=state.challenges.includes(c);
      cb.addEventListener('change',()=>{ if(cb.checked){ if(!state.challenges.includes(c)) state.challenges.push(c); } else { state.challenges=state.challenges.filter(x=>x!==c); } });
      lab.appendChild(cb); lab.appendChild(el('span',{style:'font-size:14.5px;color:var(--ink);line-height:1.4;'}, esc(c)));
      wrap.appendChild(lab);
    });
  }

  let scoreRaf=null;
  const CIRC=2*Math.PI*86;
  const RISK_CATS=[
    {key:'gov', label:'Governance & policy',        w:0.18},
    {key:'data',label:'Data protection & recovery', w:0.24},
    {key:'acc', label:'Access & systems',           w:0.20},
    {key:'det', label:'Detection & response',       w:0.22},
    {key:'ppl', label:'People & awareness',         w:0.16},
  ];
  const REC_MAP={
    gov:{t:'Establish a documented security program covering policies, roles and a risk register.',s:'Cybersecurity Program Development'},
    data:{t:'Lock down tested, recoverable backups and how sensitive data is handled.',s:'Security Assessments'},
    acc:{t:'Close the gap on patching and secure your remote or hybrid access.',s:'Security Assessments'},
    det:{t:'Put monitoring and an incident response plan in place before you need them.',s:'Cybersecurity Monitoring'},
    ppl:{t:'Run security awareness training, since your team is the first line of defence.',s:'Cybersecurity Program Development'},
  };
  const catColor=(v)=> v>=70?'#ff6b5e':v>=50?'#ffa057':v>=30?'#f2cc60':'#34d399';
  const catWord =(v)=> v>=70?'Critical':v>=50?'High':v>=30?'Moderate':'Low';

  function computeRisk(e){
    if(e&&e.preventDefault) e.preventDefault();
    const industry=$('#rf-industry').value, employees=$('#rf-employees').value;
    const ch=state.challenges, has=(c)=>ch.indexOf(c)!==-1;
    const sizeF={'1\u201310':0,'11\u201350':6,'51\u2013200':12,'200+':18}[employees];
    const indF={'Healthcare / Medical':14,'Finance / Accounting':13,'Legal / Law Firm':12,'Government / Public Sector':12,'Retail / E-commerce':9,'Startup / Technology':7,'Other':8}[industry];
    const sf=(sizeF!==undefined?sizeF:8), inf=(indF!==undefined?indF:8);
    const base=12+Math.round(sf*0.4+inf*0.5);
    const cl=(v)=>Math.max(5,Math.min(98,Math.round(v)));
    const cats={
      gov: cl(base + (has('No documented security policies')?50:0) + (has('Unmanaged third party or vendor access')?18:0) + (has('No formal cybersecurity budget')?14:0) + (has('Unclear compliance requirements')?14:0)),
      data:cl(base + (has('Backups are irregular or untested')?40:0) + (has('We handle sensitive customer data')?24:0)),
      acc: cl(base + (has('Outdated or unpatched systems')?36:0) + (has('Remote or hybrid workforce')?24:0) + (has('No multi factor authentication')?26:0) + (has('Weak or shared password practices')?20:0)),
      det: cl(base + (has('No threat monitoring in place')?36:0) + (has('No incident response plan')?32:0) + (has('Previous security incident or breach')?26:0)),
      ppl: cl(base + (has('Limited staff security training')?50:0) + (has('Weak or shared password practices')?12:0)),
    };
    let s=0; RISK_CATS.forEach(c=> s+=cats[c.key]*c.w);
    s=Math.max(8,Math.min(97,Math.round(s)));

    let tier,color,level,msg;
    if(s>=70){ tier='Critical risk'; color='#ff6b5e'; level='Level 1 → 2'; msg='Your profile shows significant unmanaged risk. Foundational controls and a structured security program should be prioritized immediately.'; }
    else if(s>=50){ tier='High risk'; color='#ffa057'; level='Level 2 → 3'; msg='Several gaps are likely leaving critical systems exposed. A targeted assessment will surface the highest impact fixes first.'; }
    else if(s>=30){ tier='Moderate risk'; color='#f2cc60'; level='Level 3 → 4'; msg='You have some protections in place, but maturing detection and response will meaningfully reduce your exposure.'; }
    else { tier='Low risk'; color='#34d399'; level='Level 4 → 5'; msg='Your fundamentals look solid. Focus now shifts to optimization, monitoring depth, and continuous improvement.'; }

    state.result={score:s,cats:cats,company:($('#rf-company').value||'').trim(),industry:industry,employees:employees,tier:tier,color:color,level:level,msg:msg,challenges:state.challenges.slice()};
    sendAssessmentEmail(state.result);
    $('#result-tier').textContent=tier; $('#result-tier').style.color=color;
    $('#result-msg').textContent=msg; $('#result-level').textContent=level;
    const ring=$('#result-ring'); ring.setAttribute('stroke',color); ring.setAttribute('stroke-dasharray',CIRC.toFixed(1)); ring.setAttribute('stroke-dashoffset',CIRC.toFixed(1));

    const bd=$('#result-breakdown'); bd.innerHTML='';
    RISK_CATS.forEach(c=>{
      const v=cats[c.key], col=catColor(v);
      const row=el('div',{style:'margin-bottom:13px;'},
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">'+
          '<span style="font-size:14.5px;color:var(--ink);">'+esc(c.label)+'</span>'+
          '<span style="font-size:13.5px;font-weight:600;color:'+col+';">'+catWord(v)+'</span>'+
        '</div>'+
        '<div style="height:6px;background:#ebe7de;overflow:hidden;">'+
          '<div class="bd-fill" style="height:100%;width:0;background:'+col+';transition:width .9s cubic-bezier(.16,1,.3,1);"></div>'+
        '</div>');
      bd.appendChild(row);
      const fill=row.querySelector('.bd-fill');
      if(reduceMotion){ fill.style.width=v+'%'; }
      else { requestAnimationFrame(()=>requestAnimationFrame(()=>{ fill.style.width=v+'%'; })); }
    });

    const ranked=RISK_CATS.slice().sort((a,b)=>cats[b.key]-cats[a.key]);
    const top=ranked.filter(c=>cats[c.key]>=45).slice(0,3);
    const recs=$('#result-recs'); recs.innerHTML='';
    if(top.length){
      recs.appendChild(el('p',{class:'sublabel'},'Recommended first moves'));
      top.forEach(c=>{
        const r=REC_MAP[c.key];
        recs.appendChild(el('div',{style:'padding:14px 0;border-top:1px solid var(--rule);'},
          '<p style="font-size:15px;line-height:1.55;color:var(--ink);">'+esc(r.t)+'</p>'+
          '<p style="font-size:13.5px;color:var(--accent);margin-top:4px;font-weight:500;">'+esc(r.s)+'</p>'));
      });
    } else {
      recs.appendChild(el('p',{class:'sublabel'},'Recommended next step'));
      recs.appendChild(el('div',{style:'padding:14px 0;border-top:1px solid var(--rule);'},
        '<p style="font-size:15px;line-height:1.55;color:var(--ink);">No single area stands out as high risk, which is a strong sign. The next step is keeping it that way with continuous monitoring and periodic review.</p>'+
        '<p style="font-size:13.5px;color:var(--accent);margin-top:4px;font-weight:500;">Security Strategy and Program Development</p>'));
    }

    $('#check-form-wrap').style.display='none'; $('#check-result-wrap').style.display='block';
    if(scoreRaf) cancelAnimationFrame(scoreRaf);
    const scoreEl=$('#result-score');
    if(reduceMotion){ scoreEl.textContent=s; ring.setAttribute('stroke-dashoffset',(CIRC*(1-s/100)).toFixed(1)); }
    else {
      const start=performance.now(), dur=1100;
      const step=(t)=>{ const p=Math.min(1,(t-start)/dur); const e2=1-Math.pow(1-p,3); const cur=Math.round(e2*s); scoreEl.textContent=cur; ring.setAttribute('stroke-dashoffset',(CIRC*(1-cur/100)).toFixed(1)); if(p<1) scoreRaf=requestAnimationFrame(step); };
      scoreRaf=requestAnimationFrame(step);
    }
    try{ window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}); }catch(_){}
  }
  function resetRisk(){
    state.result=null; state.challenges=[];
    $('#rf-company').value=''; $('#rf-industry').value=''; $('#rf-employees').value='';
    const bd=$('#result-breakdown'); if(bd) bd.innerHTML='';
    const rc=$('#result-recs'); if(rc) rc.innerHTML='';
    renderRiskForm();
    $('#check-result-wrap').style.display='none'; $('#check-form-wrap').style.display='block';
    try{ window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}); }catch(_){}
  }

  function renderContact(){ populateSelect($('#cf-service'), SERVICE_OPTIONS, 'Select a service\u2026',''); }
  let contactSending = false;
  async function sendContact(e){
    if(e&&e.preventDefault) e.preventDefault();
    if(contactSending) return;
    const form = $('#contact-form');
    const btn = form.querySelector('button[type="submit"]');
    const btnLabel = btn.textContent;
    const errBox = $('#contact-error');
    errBox.style.display = 'none';
    contactSending = true; btn.disabled = true; btn.style.opacity = '.7'; btn.textContent = 'Sending\u2026';
    const status = await sendContactEmail({
      'Name': ($('#cf-name')&&$('#cf-name').value)||'Not provided',
      'Company': ($('#cf-company')&&$('#cf-company').value)||'Not provided',
      'Email': ($('#cf-email')&&$('#cf-email').value)||'Not provided',
      'Phone': ($('#cf-phone')&&$('#cf-phone').value)||'Not provided',
      'Service interested in': ($('#cf-service')&&$('#cf-service').value)||'Not specified',
      'Message': ($('#cf-message')&&$('#cf-message').value)||'',
    });
    contactSending = false; btn.disabled = false; btn.style.opacity = ''; btn.textContent = btnLabel;
    if(status === 'failed' || status === 'throttled'){
      $('#contact-error-msg').textContent = status === 'throttled'
        ? 'You just sent a message. Please wait 30 seconds before sending another, or reach us directly:'
        : 'Your message could not be sent. Nothing was lost on your side. Please try again, or reach us directly:';
      errBox.style.display = 'block';
      errBox.focus();
      return;
    }
    form.reset();
    $('#contact-form-wrap').style.display='none'; $('#contact-sent-wrap').style.display='block';
    try{ window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}); }catch(_){}
  }

  function bookConsultation(){
    const r=state.result;
    if(r){
      const co=$('#cf-company'); if(co && r.company) co.value=r.company;
      const sv=$('#cf-service'); if(sv) sv.value='Not sure yet, need guidance';
      const msg=$('#cf-message');
      if(msg){
        const top=RISK_CATS.slice().sort((a,b)=>r.cats[b.key]-r.cats[a.key]).filter(c=>r.cats[c.key]>=45).map(c=>c.label);
        msg.value='I completed the cyber risk check'+(r.company?' for '+r.company:'')+'.\n'+
          'Result: '+r.tier+' (score '+r.score+'/100).'+
          (top.length?'\nHighest risk areas: '+top.join(', ')+'.':'')+
          '\n\nI\u2019d like to book a consultation to discuss next steps.';
      }
    }
    go('contact');
  }

  let jspdfLoading = null;
  function loadJsPdf(){
    if(window.jspdf || window.jsPDF) return Promise.resolve();
    if(!jspdfLoading){
      jspdfLoading = new Promise((resolve, reject)=>{
        const s = document.createElement('script');
        s.src = 'js/vendor/jspdf-4.2.1.umd.min.js';
        s.onload = resolve;
        s.onerror = ()=>{ jspdfLoading = null; reject(); };
        document.head.appendChild(s);
      });
    }
    return jspdfLoading;
  }

  async function generatePdf(){
    const r=state.result;
    if(!r){ return; }
    const pdfBtn = $('#result-pdf'); const pdfLabel = pdfBtn.textContent;
    pdfBtn.disabled = true; pdfBtn.textContent = 'Preparing PDF\u2026';
    try{ await loadJsPdf(); }catch(_){}
    pdfBtn.disabled = false; pdfBtn.textContent = pdfLabel;
    const lib=(window.jspdf&&window.jspdf.jsPDF)?window.jspdf.jsPDF:(window.jsPDF||null);
    if(!lib){ alert('The PDF generator could not load (it needs an internet connection). Please try again, or book a consultation and we\u2019ll email your report.'); return; }
    const doc=new lib({unit:'pt',format:'a4'});
    const W=595.28, M=48; let y=64;
    const ink=[19,32,31], muted=[92,103,100], accent=[14,90,79];
    const colFor=(v)=> v>=70?[220,70,90]:v>=50?[230,140,40]:v>=30?[210,160,40]:[40,170,120];

    doc.setFillColor(15,28,27); doc.rect(0,0,W,92,'F');
    doc.setFillColor(127,198,180); doc.circle(M+8,46,5,'F');
    doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(20); doc.text('SEQUORA',M+24,42);
    doc.setFont('helvetica','normal'); doc.setFontSize(8); doc.setTextColor(150,170,200); doc.text('SECURITY SOLUTIONS',M+24,56);
    doc.setFontSize(9); doc.setTextColor(180,200,225); doc.text('Cyber Risk Snapshot',W-M,42,{align:'right'});
    doc.text(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}),W-M,56,{align:'right'});

    y=128;
    doc.setTextColor(ink[0],ink[1],ink[2]); doc.setFont('helvetica','bold'); doc.setFontSize(16);
    doc.text(r.company?r.company:'Your organization',M,y); y+=18;
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(muted[0],muted[1],muted[2]);
    const meta=[r.industry,r.employees?r.employees+' employees':''].filter(Boolean).join('  \u2022  ');
    if(meta){ doc.text(meta,M,y); } y+=26;

    const c=colFor(r.score);
    doc.setDrawColor(230,233,240); doc.setFillColor(248,249,252); doc.roundedRect(M,y,W-2*M,84,8,8,'FD');
    doc.setTextColor(c[0],c[1],c[2]); doc.setFont('helvetica','bold'); doc.setFontSize(40); doc.text(String(r.score),M+22,y+54);
    doc.setFontSize(9); doc.setTextColor(muted[0],muted[1],muted[2]); doc.setFont('helvetica','normal'); doc.text('/ 100',M+22+doc.getTextWidth(String(r.score))+8,y+54);
    doc.setTextColor(c[0],c[1],c[2]); doc.setFont('helvetica','bold'); doc.setFontSize(15); doc.text(r.tier,M+140,y+34);
    doc.setTextColor(muted[0],muted[1],muted[2]); doc.setFont('helvetica','normal'); doc.setFontSize(9.5);
    doc.text(doc.splitTextToSize(r.msg,W-2*M-160),M+140,y+50);
    y+=104;

    doc.setTextColor(ink[0],ink[1],ink[2]); doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.text('Where your risk sits',M,y); y+=14;
    RISK_CATS.forEach(cat=>{
      const v=r.cats[cat.key], cc=colFor(v);
      doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(ink[0],ink[1],ink[2]);
      doc.text(cat.label,M,y+10);
      const word=v>=70?'Critical':v>=50?'High':v>=30?'Moderate':'Low';
      doc.setTextColor(cc[0],cc[1],cc[2]); doc.text(word,W-M,y+10,{align:'right'});
      const bx=M, bw=W-2*M, by=y+16;
      doc.setFillColor(232,235,242); doc.roundedRect(bx,by,bw,7,3,3,'F');
      doc.setFillColor(cc[0],cc[1],cc[2]); doc.roundedRect(bx,by,Math.max(6,bw*v/100),7,3,3,'F');
      y+=34;
    });
    y+=6;

    const top=RISK_CATS.slice().sort((a,b)=>r.cats[b.key]-r.cats[a.key]).filter(cat=>r.cats[cat.key]>=45).slice(0,3);
    const REC_PDF={gov:'Establish a documented security program covering policies, roles and a risk register.',data:'Lock down tested, recoverable backups and how sensitive data is handled.',acc:'Close the gap on patching and secure remote or hybrid access.',det:'Put monitoring and an incident response plan in place before you need them.',ppl:'Run security awareness training, since your team is the first line of defence.'};
    doc.setTextColor(ink[0],ink[1],ink[2]); doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.text('Recommended first moves',M,y); y+=16;
    doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(60,70,90);
    const recs = top.length? top.map(cat=>REC_PDF[cat.key]) : ['No single domain stands out as high risk. Maintain it with continuous monitoring and periodic review.'];
    recs.forEach(t=>{ doc.setFillColor(accent[0],accent[1],accent[2]); doc.circle(M+3,y-3,2,'F'); const lines=doc.splitTextToSize(t,W-2*M-16); doc.text(lines,M+14,y); y+=lines.length*13+6; });

    const fy=812;
    doc.setDrawColor(230,233,240); doc.line(M,fy-16,W-M,fy-16);
    doc.setFontSize(8.5); doc.setTextColor(muted[0],muted[1],muted[2]);
    doc.text('Sequora Security Solutions  \u2022  Port of Spain, Trinidad & Tobago  \u2022  info@sequorasecurity.com',M,fy);
    doc.text('Indicative self-assessment, not a formal audit.',W-M,fy,{align:'right'});

    const safe=(r.company||'organization').replace(/[^a-z0-9]+/gi,'-').replace(/^-+|-+$/g,'').toLowerCase()||'organization';
    doc.save('Sequora-Cyber-Risk-Report-'+safe+'.pdf');
  }

  function renderFooter(){
    const fn=$('#footer-nav'); fn.innerHTML='';
    NAV.forEach(item=>{ const b=el('button',{class:'footer-link'}, esc(item.label)); b.addEventListener('click',()=>go(item.id)); fn.appendChild(b); });
    const fs=$('#footer-services'); fs.innerHTML='';
    FOOTER_SERVICES.forEach(s=>{ const b=el('button',{class:'footer-link'}, esc(s)); b.addEventListener('click',()=>go('services')); fs.appendChild(b); });
  }

  // ---------------------------------------------------------------
  // 3D scenes: a lattice core inside three orbit rings on the x, y and
  // z axes. Plain canvas 2D with a small perspective projection, no
  // libraries. The home hero has the large one; About, Services,
  // Solutions and Maturity each get a smaller variant in their header.
  // ---------------------------------------------------------------
  const CYAN = '34,211,238', BLUE = '96,165,250', INK = '231,236,245', DIM = '139,151,173';
  const SCENE_VARIANTS = {
    hero:      {core:'ico',  labels:['Technology','Process','People'], scale:0.30},
    about:     {core:'cube', labels:['Assess','Advise','Implement'],   scale:0.29},
    services:  {core:'octa', labels:['Assess','Comply','Respond'],     scale:0.29},
    solutions: {core:'ico',  labels:['Finance','Public sector','Health'], scale:0.29},
    maturity:  {core:'stack',labels:['Initial','Managed','Optimised'], scale:0.29},
  };
  const scenes = [];   // {page, stage, running, raf, visible, draw, frame}

  function coreGeometry(kind){
    const norm = (pts,r)=> pts.map(v=>{ const l=Math.hypot(v[0],v[1],v[2]); return [v[0]/l*r, v[1]/l*r, v[2]/l*r]; });
    let v, maxEdge;
    if(kind==='cube'){ v=[]; for(const x of [-1,1]) for(const y of [-1,1]) for(const z of [-1,1]) v.push([x,y,z]); v=norm(v,0.5); maxEdge=0.6; }
    else if(kind==='octa'){ v=norm([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],0.55); maxEdge=0.8; }
    else if(kind==='stack'){
      // five stacked squares, one per maturity level, growing as they rise
      v=[]; for(let i=0;i<5;i++){ const y=-0.48+i*0.24, r=0.18+i*0.07; v.push([r,y,r],[-r,y,r],[-r,y,-r],[r,y,-r]); }
      const e=[]; for(let i=0;i<5;i++){ const b=i*4; for(let k=0;k<4;k++) e.push([b+k,b+(k+1)%4]); if(i) for(let k=0;k<4;k++) e.push([b+k,b-4+k]); }
      return {v:v, e:e};
    }
    else { const t=(1+Math.sqrt(5))/2; v=norm([[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],0.46); maxEdge=0.5; }
    const e=[];
    for(let i=0;i<v.length;i++) for(let j=i+1;j<v.length;j++){
      const d=Math.hypot(v[i][0]-v[j][0],v[i][1]-v[j][1],v[i][2]-v[j][2]);
      if(d<maxEdge) e.push([i,j]);
    }
    return {v:v, e:e};
  }

  function createScene(stage, cv, page, opts){
    if(!stage || !cv || !cv.getContext) return;
    const ctx = cv.getContext('2d');
    const sc = {page:page, stage:stage, running:false, raf:null, visible:true};
    let W=0, H=0, dpr=1, S=1, CW=0, CH=0;

    const shell = [];
    const N = opts.core==='stack' ? 90 : 150, GA = Math.PI*(3-Math.sqrt(5));
    for(let i=0;i<N;i++){
      const y = 1 - (i/(N-1))*2, r = Math.sqrt(1-y*y), th = GA*i;
      shell.push([Math.cos(th)*r*0.92, y*0.92, Math.sin(th)*r*0.92]);
    }
    const core = coreGeometry(opts.core);
    const rings = [
      {r:1.34, u:[1,0,0], v:[0,1,0], label:opts.labels[0], n:3, sp: 0.32, col:CYAN},
      {r:1.46, u:[0,1,0], v:[0,0,1], label:opts.labels[1], n:2, sp:-0.26, col:BLUE},
      {r:1.58, u:[0,0,1], v:[1,0,0], label:opts.labels[2], n:3, sp: 0.21, col:CYAN},
    ];
    const AX = 2.25;

    let rotY = -0.6, rotX = 0.42, velY = 0.0022, velX = 0;
    let targetTiltX = 0, targetTiltY = 0, tiltX = 0, tiltY = 0;
    let dragging = false, lastX = 0, lastY = 0, time = 0, lastTs = 0;

    function resize(){
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio||1, 2);
      CW = r.width; CH = r.height; if(!CW||!CH) return;
      cv.width = Math.round(CW*dpr); cv.height = Math.round(CH*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const sr = stage.getBoundingClientRect();
      W = CW; H = CH;
      S = Math.min(sr.width, sr.height)*opts.scale;
    }

    function P(p){
      const ay = rotY + tiltY, ax = rotX + tiltX;
      const cy=Math.cos(ay), sy=Math.sin(ay), cx=Math.cos(ax), sx=Math.sin(ax);
      let x = p[0]*cy - p[2]*sy, z = p[0]*sy + p[2]*cy, y = p[1];
      const y2 = y*cx - z*sx, z2 = y*sx + z*cx;
      const cam = 5.2, k = cam/(cam + z2);
      return [W/2 + x*k*S, H/2 - y2*k*S, Math.max(0,Math.min(1,(1.9 - z2)/3.8)), k];
    }
    const ringPoint = (rg, a)=> [rg.r*(Math.cos(a)*rg.u[0]+Math.sin(a)*rg.v[0]), rg.r*(Math.cos(a)*rg.u[1]+Math.sin(a)*rg.v[1]), rg.r*(Math.cos(a)*rg.u[2]+Math.sin(a)*rg.v[2])];
    function line(a,b,alpha,col,w){
      ctx.strokeStyle = 'rgba('+col+','+alpha.toFixed(3)+')'; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.stroke();
    }
    function dot(p,r,alpha,col){
      ctx.fillStyle = 'rgba('+col+','+alpha.toFixed(3)+')';
      ctx.beginPath(); ctx.arc(p[0],p[1],r,0,6.2832); ctx.fill();
    }

    function draw(){
      if(!W) return;
      ctx.clearRect(0,0,W,H);
      const big = opts.scale >= 0.3;
      ctx.font = '500 '+(big?12:11)+'px "Geist Mono", ui-monospace, monospace';

      // Axes: dashed, ticked, with a glowing marker travelling along each
      const axes = [[1,0,0,'x'],[0,1,0,'y'],[0,0,1,'z']];
      axes.forEach((a,i)=>{
        const at = f=> P([a[0]*AX*f,a[1]*AX*f,a[2]*AX*f]);
        const segs = 30;
        for(let s=0;s<segs;s+=2){
          const p0=at(2*s/segs-1), p1=at(2*(s+1)/segs-1);
          line(p0,p1,0.14+0.3*p0[2],DIM,1);
        }
        for(let tk=-4;tk<=4;tk++){
          if(!tk) continue;
          const q=at(tk/4.4); dot(q,1.3*q[3],0.2+0.35*q[2],DIM);
        }
        const B = at(1), A = at(-1);
        // arrow head and label at the positive end
        dot(B, 2.4*B[3], 0.4+0.5*B[2], CYAN);
        ctx.fillStyle = 'rgba('+CYAN+','+(0.45+0.5*B[2]).toFixed(3)+')';
        ctx.fillText(a[3], B[0]+8, B[1]+4);
        dot(A, 1.6*A[3], 0.2+0.3*A[2], DIM);
        const m = Math.sin(time*0.55 + i*2.1)*0.92;
        const M = at(m);
        const g = ctx.createRadialGradient(M[0],M[1],0,M[0],M[1],10*M[3]);
        g.addColorStop(0,'rgba('+CYAN+','+(0.45*(0.4+0.6*M[2])).toFixed(3)+')'); g.addColorStop(1,'rgba('+CYAN+',0)');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(M[0],M[1],10*M[3],0,6.2832); ctx.fill();
        dot(M, 2.6*M[3], 0.6+0.4*M[2], CYAN);
      });

      const ringSegs = 120, drawRing = (rg, front)=>{
        for(let s=0;s<ringSegs;s++){
          const p0=P(ringPoint(rg, s/ringSegs*6.2832)), p1=P(ringPoint(rg, (s+1)/ringSegs*6.2832));
          if((p0[2]>0.5)!==front) continue;
          line(p0,p1,0.12+0.4*p0[2],INK,1);
        }
      };
      rings.forEach(rg=>drawRing(rg,false));

      for(const v of shell){ const p=P(v); dot(p, 1.25*p[3], 0.10+0.55*p[2]*p[2], CYAN); }
      const ip = core.v.map(P);
      core.e.forEach(e=> line(ip[e[0]], ip[e[1]], 0.2+0.5*(ip[e[0]][2]+ip[e[1]][2])/2, BLUE, 1.1));
      ip.forEach(p=> dot(p, 1.9*p[3], 0.4+0.6*p[2], CYAN));
      const c=P([0,0,0]);
      const pulse = 0.55 + 0.08*Math.sin(time*1.6);
      const g=ctx.createRadialGradient(c[0],c[1],0,c[0],c[1],S*pulse);
      g.addColorStop(0,'rgba('+CYAN+',.18)'); g.addColorStop(1,'rgba('+CYAN+',0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(c[0],c[1],S*pulse,0,6.2832); ctx.fill();
      dot(c,3.2,0.95,CYAN);

      rings.forEach(rg=>drawRing(rg,true));

      rings.forEach((rg,ri)=>{
        for(let k=0;k<rg.n;k++){
          const a0 = time*rg.sp + k*(6.2832/rg.n) + ri;
          for(let tr=7;tr>=0;tr--){
            const p=P(ringPoint(rg, a0 - tr*0.035*Math.sign(rg.sp)));
            dot(p, (tr?1.6:3)*p[3], (tr? 0.06*(8-tr) : 1)*(0.35+0.65*p[2]), rg.col);
          }
        }
        const L=P(ringPoint(rg, 0.62+ri*1.9));
        ctx.fillStyle='rgba('+INK+','+(0.25+0.6*L[2]).toFixed(3)+')';
        ctx.fillText(rg.label, L[0]+8, L[1]-6);
        dot(L,1.6,0.3+0.6*L[2],INK);
      });
    }
    sc.draw = draw;

    sc.frame = function frame(ts){
      if(!sc.running){ sc.raf=null; return; }
      const dt = lastTs ? Math.min(50, ts-lastTs) : 16; lastTs = ts;
      time += dt/1000;
      if(!dragging){
        velY += (0.0022 - velY)*0.02; velX *= 0.95;
        rotX += (0.42 - rotX)*0.01;
      }
      rotY += velY*(dt/16); rotX += velX*(dt/16);
      tiltX += (targetTiltX - tiltX)*0.05; tiltY += (targetTiltY - tiltY)*0.05;
      draw();
      sc.raf = requestAnimationFrame(sc.frame);
    };

    stage.addEventListener('pointerdown', e=>{ dragging=true; lastX=e.clientX; lastY=e.clientY; try{stage.setPointerCapture(e.pointerId);}catch(_){} });
    stage.addEventListener('pointerup', e=>{ dragging=false; try{stage.releasePointerCapture(e.pointerId);}catch(_){} });
    stage.addEventListener('pointercancel', ()=>{ dragging=false; });
    stage.addEventListener('pointermove', e=>{
      const r = stage.getBoundingClientRect();
      if(dragging){
        velY = (e.clientX-lastX)*0.006; velX = (e.clientY-lastY)*0.004;
        rotY += velY; rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
        lastX=e.clientX; lastY=e.clientY;
        if(reduceMotion) draw();
      } else {
        targetTiltY = ((e.clientX-r.left)/r.width - 0.5)*0.35;
        targetTiltX = ((e.clientY-r.top)/r.height - 0.5)*0.25;
      }
    });
    stage.addEventListener('pointerleave', ()=>{ targetTiltX=0; targetTiltY=0; });

    if('ResizeObserver' in window) new ResizeObserver(()=>{ resize(); draw(); }).observe(stage);
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>{ sc.visible = es[0].isIntersecting; manageCanvas(); }).observe(stage);
    }
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(()=>draw());
    resize(); draw();
    scenes.push(sc);
  }

  function setupScenes(){
    createScene($('#hero-3d'), $('#sq-scene'), 'home', SCENE_VARIANTS.hero);
    document.querySelectorAll('.mini-3d[data-scene]').forEach(st=>{
      const key = st.getAttribute('data-scene');
      const page = st.closest('.page') ? st.closest('.page').getAttribute('data-page') : key;
      createScene(st, st.querySelector('canvas'), page, SCENE_VARIANTS[key] || SCENE_VARIANTS.about);
    });
    document.addEventListener('visibilitychange', manageCanvas);
  }

  // Only the scene on the page being shown animates, and only while it
  // is on screen and the tab is visible.
  function manageCanvas(){
    scenes.forEach(sc=>{
      const onPage = state.page===sc.page;
      const shouldRun = onPage && sc.visible && !document.hidden && !reduceMotion;
      if(shouldRun && !sc.running){ sc.running = true; sc.raf = requestAnimationFrame(sc.frame); }
      else if(!shouldRun && sc.running){ sc.running = false; if(sc.raf) cancelAnimationFrame(sc.raf); sc.raf = null; }
      if(onPage && sc.draw) sc.draw();
    });
  }

  // Scroll reveal on content blocks, plus a cursor spotlight on cards.
  const REVEAL_SEL = '.page-head > *, .head-row, .item, .ind, .svc-row, .svc-block, .step, .rows > div, .stats, .spec, .faq-item, .feature, .cta, .lead, .team-strip, #maturity-cards, #maturity-detail, .chips, .split-head, .legal h2';
  function tagReveal(){
    if(reduceMotion) return;
    document.querySelectorAll(REVEAL_SEL).forEach(n=>{
      if(n.closest('.hero')) return;
      n.classList.add('reveal');
    });
    document.querySelectorAll('.item, .ind, .panel').forEach(n=> n.classList.add('glow'));
    document.addEventListener('pointermove', e=>{
      const t = e.target.closest && e.target.closest('.glow'); if(!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--mx', (e.clientX-r.left)+'px'); t.style.setProperty('--my', (e.clientY-r.top)+'px');
    }, {passive:true});
  }

  function setupScrollProgress(){
    const bar=$('#scroll-prog'); if(!bar) return;
    const onScroll=()=>{ const h=document.documentElement.scrollHeight-window.innerHeight; const p=h>0?(window.scrollY/h)*100:0; bar.style.width=Math.min(100,Math.max(0,p))+'%'; };
    window.addEventListener('scroll',onScroll,{passive:true}); window.addEventListener('resize',onScroll); onScroll();
  }

  function init(){
    setupReveal();
    renderNav(); renderTrust(); renderStats(); renderWhy(); renderCreds(); renderDifferentiators();
    renderOutcomes(); renderTT(); renderProof(); renderHomeFrameworks();
    renderServicesPreview(); renderApproach('approach-strip'); renderApproach('approach-about');
    renderServicesFull(); renderIndustries(); renderFaq();
    renderRiskForm(); renderContact(); renderFooter(); renderMaturity();

    document.body.addEventListener('click',(e)=>{ const t=e.target.closest('[data-go]'); if(t){ if(t.tagName==='A') e.preventDefault(); go(t.getAttribute('data-go')); } });
    $('#burger').addEventListener('click',()=> mobileOpen?closeMobile():openMobile());
    $('#risk-form').addEventListener('submit', computeRisk);
    $('#risk-reset').addEventListener('click', resetRisk);
    $('#contact-form').addEventListener('submit', sendContact);
    $('#result-pdf').addEventListener('click', generatePdf);
    $('#result-book').addEventListener('click', bookConsultation);

    tagReveal(); setupScenes(); setupScrollProgress();
    window.addEventListener('popstate', ()=> go(pageFromHash(), true));
    window.addEventListener('hashchange', ()=> { if(pageFromHash() !== state.page) go(pageFromHash(), true); });
    state.page = null;
    go(pageFromHash(), true);
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
