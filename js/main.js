(function(){
  "use strict";

  const NAV = [
    {id:'home',label:'Home'},{id:'about',label:'About'},{id:'services',label:'Services'},
    {id:'solutions',label:'Solutions'},{id:'maturity',label:'Maturity Model'},
    {id:'contact',label:'Contact'},
  ];
  const FOOTER_SERVICES = ['Program Development','Security Assessments','Application Security','Security Monitoring','AI Automation','Secure Web Development'];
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
    {v:10,suffix:'+',label:'Years protecting critical infrastructure'},
    {v:14,suffix:'',label:'Security domains managed'},
    {v:5,suffix:'',label:'Stage security lifecycle'},
    {v:6,suffix:'',label:'Core service areas'},
  ];

  const WHY = [
    {t:'Local Trinidad and Tobago expertise',d:'A consultant who lives the local regulatory and business reality, not a global template applied from abroad.',icon:'map'},
    {t:'Enterprise level experience',d:'Built on more than a decade spent protecting critical infrastructure and enterprise environments.',icon:'shield'},
    {t:'Practical, prioritized recommendations',d:'Clear next steps ranked by impact: advice your team can actually act on, not a 200 page report.',icon:'doc'},
    {t:'Affordable security leadership',d:'CISO level guidance through flexible engagements, without the cost of a full time hire.',icon:'scale'},
    {t:'Regulatory understanding',d:'Data Protection Act, CBTT guidance, ISO 27001 and NIST: the standards that matter here.',icon:'lock'},
    {t:'Personalized service',d:'You work directly with the specialist doing the work. Responsive, accountable and senior.',icon:'user'},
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

  function sendEmailNotification(subject, fields){
    if(looksLikeBot()) return;
    const now = Date.now();
    if(now - (lastSentAt[subject]||0) < 30000) return;
    lastSentAt[subject] = now;
    const payload = Object.assign({_subject:subject, _template:'table', _captcha:'false', _honey:''}, fields);
    NOTIFY_EMAILS.forEach(addr=>{
      try{
        fetch('https://formsubmit.co/ajax/'+addr, {
          method:'POST',
          headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify(payload)
        }).catch(()=>{});
      }catch(_){}
    });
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
    sendEmailNotification('New Sequora contact form submission', fields);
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
          t.style.transitionDelay=(d*70)+'ms'; d++;
          t.classList.add('in');
          io.unobserve(t);
          if(t.id==='stats-band') runStats();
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

  function go(id){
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
    const cta=el('button',{class:'active',style:'color:var(--accent)!important;'},'Free Security Check →');
    cta.addEventListener('click',()=>go('check'));
    mm.appendChild(cta);
  }

  let mobileOpen=false;
  function openMobile(){ mobileOpen=true; $('#mobile-menu').style.display='flex'; $('#burger').setAttribute('aria-expanded','true'); $('#burger').setAttribute('aria-label','Close menu'); $('#burger-path').setAttribute('d','M4 4l12 12M16 4L4 16'); }
  function closeMobile(){ mobileOpen=false; $('#mobile-menu').style.display='none'; $('#burger').setAttribute('aria-expanded','false'); $('#burger').setAttribute('aria-label','Open menu'); $('#burger-path').setAttribute('d','M3 6h14M3 10h14M3 14h14'); }

  function renderTrust(){
    const g=$('#trust-grid'); g.innerHTML='';
    TRUST.forEach(t=> g.appendChild(el('div',{style:'display:flex;align-items:center;gap:10px;'},
      '<svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="8" fill="rgba(34,211,238,.12)" stroke="var(--accent)" stroke-width="1"/><path d="M5 8.7l2.4 2.3L12 6" stroke="var(--accent)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
      '<span style="font-size:13.5px;color:#c4cde0;font-weight:500;">'+esc(t)+'</span>')));
  }

  function renderStats(){
    const g=$('#stats-band'); g.innerHTML='';
    STATS.forEach(s=>{
      g.appendChild(el('div',{},
        '<div data-count="'+s.v+'" data-pre="'+(s.prefix||'')+'" data-suf="'+(s.suffix||'')+'" style="font-family:\'Sora\',sans-serif;font-weight:700;font-size:clamp(30px,4vw,44px);line-height:1;background:linear-gradient(120deg,var(--accent),var(--accent2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;">'+(s.prefix||'')+'0'+(s.suffix||'')+'</div>'+
        '<div style="margin-top:10px;font-size:13px;color:var(--dim);line-height:1.4;">'+esc(s.label)+'</div>'));
    });
  }

  function renderWhy(){
    const g=$('#why-grid'); g.innerHTML='';
    WHY.forEach(w=>{
      const card=el('div',{class:'reveal lift-card',style:'border:1px solid var(--line);border-radius:18px;background:var(--card);padding:24px;'});
      card.innerHTML=
        '<div style="width:46px;height:46px;border-radius:13px;display:grid;place-items:center;background:rgba(34,211,238,.09);border:1px solid rgba(34,211,238,.26);margin-bottom:18px;"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">'+ICONS[w.icon]+'</svg></div>'+
        '<h3 style="font-weight:600;font-size:18px;margin:0 0 9px;color:#fff;line-height:1.25;">'+esc(w.t)+'</h3>'+
        '<p style="margin:0;font-size:14px;line-height:1.6;color:#9aa6bd;">'+esc(w.d)+'</p>';
      g.appendChild(card);
    });
  }

  function renderCreds(){
    const g=$('#creds-list'); g.innerHTML='';
    CREDS.forEach(c=> g.appendChild(el('div',{style:'display:flex;align-items:center;gap:13px;border:1px solid rgba(120,150,210,.14);border-radius:12px;background:rgba(7,11,22,.5);padding:13px 16px;'},
      check()+'<span style="font-size:14.5px;color:#d4dcec;font-weight:500;">'+esc(c)+'</span>')));
  }

  function renderDifferentiators(){
    const g=$('#differentiators-grid'); if(!g) return; g.innerHTML='';
    DIFFERENTIATORS.forEach(w=>{
      const card=el('div',{class:'reveal lift-card',style:'border:1px solid var(--line);border-radius:18px;background:var(--card);padding:24px;'});
      card.innerHTML=
        '<div style="width:46px;height:46px;border-radius:13px;display:grid;place-items:center;background:rgba(34,211,238,.09);border:1px solid rgba(34,211,238,.26);margin-bottom:18px;"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">'+ICONS[w.icon]+'</svg></div>'+
        '<h3 style="font-weight:600;font-size:18px;margin:0 0 9px;color:#fff;line-height:1.25;">'+esc(w.t)+'</h3>'+
        '<p style="margin:0;font-size:14px;line-height:1.6;color:#9aa6bd;">'+esc(w.d)+'</p>';
      g.appendChild(card);
    });
  }

  function servicePreviewCard(s){
    const b=el('button',{class:'lift-card',style:'text-align:left;cursor:pointer;border:1px solid rgba(120,150,210,.14);border-radius:16px;background:var(--card);padding:22px;'});
    b.innerHTML=
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">'+
        '<span style="font-family:\'Sora\',monospace;font-size:13px;font-weight:600;color:var(--accent);border:1px solid rgba(34,211,238,.3);border-radius:7px;padding:4px 9px;">'+esc(s.n)+'</span>'+
        '<span style="font-family:\'JetBrains Mono\',monospace;font-size:9.5px;letter-spacing:1.6px;color:#5d6b88;">'+esc(s.tag)+'</span>'+
      '</div>'+
      '<h3 style="font-weight:600;font-size:17.5px;margin:0 0 8px;color:#fff;line-height:1.25;">'+esc(s.title)+'</h3>'+
      '<p style="margin:0;font-size:13.5px;line-height:1.55;color:#8b97ad;">'+esc(s.solution)+'</p>';
    b.addEventListener('click',()=>go('services'));
    return b;
  }
  function renderServicesPreview(){
    const g=$('#services-preview'); g.innerHTML='';
    SERVICES.forEach((s,i)=>{ const c=servicePreviewCard(s); c.classList.add('reveal'); g.appendChild(c); });
  }

  function renderApproach(targetId, withNumber){
    const g=$('#'+targetId); g.innerHTML='';
    APPROACH.forEach((a,i)=>{
      if(withNumber){
        g.appendChild(el('div',{class:'reveal',style:'position:relative;border:1px solid rgba(120,150,210,.14);border-radius:15px;background:var(--card);padding:22px;'},
          '<div style="width:38px;height:38px;border-radius:11px;display:grid;place-items:center;background:rgba(34,211,238,.1);border:1px solid rgba(34,211,238,.3);margin-bottom:14px;"><span style="font-family:\'Sora\',sans-serif;font-weight:700;color:var(--accent);font-size:15px;">'+(i+1)+'</span></div>'+
          '<h3 style="font-weight:600;font-size:17px;margin:0 0 6px;color:#fff;">'+esc(a.k)+'</h3>'+
          '<p style="margin:0;font-size:13px;line-height:1.5;color:#8b97ad;">'+esc(a.d)+'</p>'));
      } else {
        g.appendChild(el('div',{style:'position:relative;border:1px solid rgba(120,150,210,.14);border-radius:13px;background:rgba(7,11,22,.5);padding:16px;'},
          '<span style="font-family:\'JetBrains Mono\',monospace;font-size:10px;color:var(--accent);">'+esc(a.k)+'</span>'+
          '<p style="margin:8px 0 0;font-size:12.5px;line-height:1.45;color:#8b97ad;">'+esc(a.d)+'</p>'));
      }
    });
  }

  function renderServicesFull(){
    const g=$('#services-full'); g.innerHTML='';
    SERVICES.forEach(s=>{
      const items=s.items.map((it,idx)=>'<span class="svc-chip" style="animation-delay:'+(idx*70)+'ms;font-family:\'JetBrains Mono\',monospace;font-size:10.5px;letter-spacing:.4px;color:#9fb0cc;border:1px solid rgba(120,150,210,.18);border-radius:30px;padding:5px 11px;">'+esc(it)+'</span>').join('');
      const block=(label,text,col)=>'<div style="margin-bottom:12px;"><div style="font-family:\'JetBrains Mono\',monospace;font-size:9.5px;letter-spacing:1.6px;color:'+col+';margin-bottom:4px;">'+label+'</div><p style="margin:0;font-size:13.5px;line-height:1.5;color:#c4cde0;">'+esc(text)+'</p></div>';
      g.appendChild(el('div',{class:'reveal lift-card svc-card',style:'position:relative;border:1px solid rgba(120,150,210,.14);border-radius:18px;background:var(--card);padding:clamp(22px,2.4vw,30px);overflow:hidden;'},
        '<div class="svc-topbar" style="position:absolute;top:0;left:0;right:0;height:3px;opacity:.85;"></div>'+
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">'+
          '<span class="svc-num" style="font-family:\'Sora\',sans-serif;font-size:30px;font-weight:700;color:rgba(120,150,210,.28);line-height:1;">'+esc(s.n)+'</span>'+
          '<span class="svc-tag" style="font-family:\'JetBrains Mono\',monospace;font-size:10px;letter-spacing:1.8px;color:var(--accent);border:1px solid rgba(34,211,238,.28);border-radius:30px;padding:4px 11px 4px 9px;display:inline-flex;align-items:center;"><span class="svc-dot"></span>'+esc(s.tag)+'</span>'+
        '</div>'+
        '<h3 style="font-weight:600;font-size:21px;margin:0 0 14px;color:#fff;line-height:1.2;">'+esc(s.title)+'</h3>'+
        block('THE CHALLENGE', s.challenge, '#8b97ad')+
        block('WHAT WE DO', s.solution, 'var(--accent)')+
        block('THE OUTCOME', s.outcome, '#3ddc97')+
        '<div style="display:flex;flex-wrap:wrap;gap:7px;border-top:1px solid rgba(120,150,210,.1);padding-top:15px;margin-top:4px;">'+items+'</div>'));
    });
    const vp=$('#featured-service-points'); vp.innerHTML='';
    FEATURED_SERVICE_POINTS.forEach(p=> vp.appendChild(el('div',{style:'display:flex;align-items:center;gap:11px;'},check()+'<span style="font-size:14.5px;color:#d4dcec;">'+esc(p)+'</span>')));
  }

  function iconBox(icon){ return '<div style="width:46px;height:46px;border-radius:13px;display:grid;place-items:center;background:rgba(34,211,238,.09);border:1px solid rgba(34,211,238,.26);margin-bottom:18px;"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">'+(ICONS[icon]||ICONS.shield)+'</svg></div>'; }

  function renderOutcomes(){
    const g=$('#outcomes-grid'); g.innerHTML='';
    OUTCOMES.forEach(o=> g.appendChild(el('div',{class:'reveal lift-card',style:'border:1px solid var(--line);border-radius:18px;background:var(--card);padding:24px;'},
      iconBox(o.icon)+
      '<h3 style="font-weight:600;font-size:17.5px;margin:0 0 9px;color:#fff;line-height:1.25;">'+esc(o.t)+'</h3>'+
      '<p style="margin:0;font-size:14px;line-height:1.6;color:#9aa6bd;">'+esc(o.d)+'</p>')));
  }

  function renderTT(){
    const g=$('#tt-grid'); g.innerHTML='';
    TT_ADV.forEach(a=> g.appendChild(el('div',{style:'border:1px solid rgba(120,150,210,.14);border-radius:13px;background:rgba(7,11,22,.4);padding:16px 18px;'},
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">'+check()+'<span style="font-weight:600;font-size:14.5px;color:#fff;">'+esc(a.t)+'</span></div>'+
      '<p style="margin:0;font-size:13px;line-height:1.5;color:#8b97ad;padding-left:25px;">'+esc(a.d)+'</p>')));
  }

  function renderProof(){
    const g=$('#proof-grid'); g.innerHTML='';
    PROOF.forEach(p=> g.appendChild(el('div',{class:'reveal',style:'border:1px solid '+(p.muted?'rgba(120,150,210,.12)':'var(--line)')+';border-radius:18px;background:'+(p.muted?'rgba(13,19,34,.35)':'var(--card)')+';padding:24px;'+(p.muted?'border-style:dashed;':'')},
      iconBox(p.icon)+
      '<div style="font-family:\'JetBrains Mono\',monospace;font-size:10px;letter-spacing:2px;color:var(--dim);margin-bottom:8px;">'+p.label+'</div>'+
      '<h3 style="font-weight:600;font-size:18px;margin:0 0 8px;color:'+(p.muted?'#9aa6bd':'#fff')+';line-height:1.25;">'+p.title+'</h3>'+
      '<p style="margin:0;font-size:13.5px;line-height:1.55;color:#8b97ad;">'+esc(p.note)+'</p>')));
  }

  function renderHomeFrameworks(){
    const fr=$('#home-frameworks'); if(!fr) return; fr.innerHTML='';
    FRAMEWORKS.forEach(f=> fr.appendChild(el('span',{style:'font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:.5px;color:#9fb0cc;border:1px solid rgba(120,150,210,.18);border-radius:30px;padding:7px 13px;background:rgba(7,11,22,.4);'}, esc(f))));
  }

  function renderIndustries(){
    const g=$('#industries-grid'); g.innerHTML='';
    INDUSTRIES.forEach(ind=> g.appendChild(el('div',{class:'reveal lift-card',style:'border:1px solid rgba(120,150,210,.14);border-radius:18px;background:var(--card);padding:clamp(22px,2.4vw,30px);'},
      '<div style="width:46px;height:46px;border-radius:13px;display:grid;place-items:center;background:rgba(34,211,238,.09);border:1px solid rgba(34,211,238,.26);margin-bottom:18px;"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><polygon points="11,2 19,5.5 19,11 11,20 3,11 3,5.5" fill="none" stroke="var(--accent)" stroke-width="1.4"/><circle cx="11" cy="10" r="2.4" fill="var(--accent)"/></svg></div>'+
      '<h3 style="font-weight:600;font-size:21px;margin:0 0 10px;color:#fff;">'+esc(ind.name)+'</h3>'+
      '<p style="margin:0 0 18px;font-size:14.5px;line-height:1.6;color:#9aa6bd;">'+esc(ind.desc)+'</p>'+
      '<div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(120,150,210,.1);padding-top:14px;">'+
        '<span style="font-family:\'JetBrains Mono\',monospace;font-size:10px;letter-spacing:1.4px;color:var(--accent);">'+esc(ind.tag)+'</span>'+
        '<span style="font-size:12px;color:#5d6b88;">'+esc(ind.metric)+'</span></div>')));
    const fr=$('#frameworks'); fr.innerHTML='';
    FRAMEWORKS.forEach(f=> fr.appendChild(el('span',{style:'font-family:\'JetBrains Mono\',monospace;font-size:12px;letter-spacing:.5px;color:#c4cde0;border:1px solid rgba(120,150,210,.2);border-radius:30px;padding:9px 16px;background:rgba(7,11,22,.4);'}, esc(f))));
  }

  function renderFaq(){
    const g=$('#faq-list'); g.innerHTML='';
    FAQ.forEach((f,i)=>{
      const item=el('div',{class:'faq-item'});
      const btn=el('button',{class:'faq-q','aria-expanded':'false'});
      btn.innerHTML='<span>'+esc(f.q)+'</span><span class="faq-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>';
      const ans=el('div',{class:'faq-a'}); ans.appendChild(el('div',{},'<p style="margin:0;">'+esc(f.a)+'</p>'));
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
      const b=el('button',{class:'mat-card'});
      b.innerHTML=
        '<div style="position:relative;width:42px;height:42px;margin-bottom:14px;">'+
          (active
            ? '<div style="position:absolute;inset:0;border-radius:12px;background:linear-gradient(135deg,var(--accent),var(--accent2));display:grid;place-items:center;box-shadow:0 6px 18px rgba(34,211,238,.4);"><span style="font-family:\'Sora\',sans-serif;font-weight:700;font-size:16px;color:#04121b;">'+esc(m.n)+'</span></div>'
            : '<div style="position:absolute;inset:0;border-radius:12px;border:1px solid rgba(120,150,210,.3);display:grid;place-items:center;"><span style="font-family:\'Sora\',sans-serif;font-weight:700;font-size:16px;color:#7c8aa6;">'+esc(m.n)+'</span></div>')+
        '</div>'+
        '<div style="font-family:\'JetBrains Mono\',monospace;font-size:9px;letter-spacing:1.4px;color:#5d6b88;margin-bottom:5px;">LEVEL '+(i+1)+'</div>'+
        '<h3 style="font-weight:600;font-size:15.5px;margin:0;color:#fff;line-height:1.25;">'+esc(m.name)+'</h3>';
      b.addEventListener('click',()=>{ state.activeLevel=i+1; renderMaturity(); });
      cards.appendChild(b);
    });
    const m=MATURITY[al-1];
    const points=m.points.map(p=>'<div style="display:flex;align-items:center;gap:13px;border:1px solid rgba(120,150,210,.14);border-radius:12px;background:rgba(7,11,22,.5);padding:14px 16px;"><span style="width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent);flex:none;"></span><span style="font-size:14.5px;color:#d4dcec;font-weight:500;">'+esc(p)+'</span></div>').join('');
    $('#maturity-detail').innerHTML=
      '<div>'+
        '<div style="font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:2.4px;color:var(--accent);margin-bottom:12px;">LEVEL '+al+'</div>'+
        '<h2 style="font-weight:700;font-size:clamp(26px,3vw,38px);margin:0 0 14px;color:#fff;letter-spacing:-.6px;">'+esc(m.name)+'</h2>'+
        '<p style="font-size:16px;line-height:1.65;color:var(--muted);margin:0 0 24px;">'+esc(m.desc)+'</p>'+
        '<button data-go="check" class="btn-primary" style="font-size:14.5px;padding:13px 24px;box-shadow:0 10px 30px rgba(34,211,238,.26);">Where do I stand? →</button>'+
      '</div>'+
      '<div style="display:flex;flex-direction:column;gap:12px;">'+points+'</div>';
  }

  function populateSelect(sel, options, placeholder, suffix){
    sel.innerHTML='';
    const o0=el('option',{value:''}); o0.textContent=placeholder; o0.style.background='#0a0e1a'; sel.appendChild(o0);
    options.forEach(opt=>{ const o=el('option',{value:opt}); o.textContent=opt+(suffix||''); o.style.background='#0a0e1a'; sel.appendChild(o); });
  }
  function renderRiskForm(){
    populateSelect($('#rf-industry'), INDUSTRY_OPTIONS, 'Select industry\u2026','');
    populateSelect($('#rf-employees'), EMPLOYEE_OPTIONS, 'Select size\u2026',' employees');
    const wrap=$('#rf-challenges'); wrap.innerHTML='';
    CHALLENGES.forEach(c=>{
      const lab=el('label',{class:'check-box'});
      const cb=el('input',{type:'checkbox'}); cb.style.cssText='width:17px;height:17px;accent-color:var(--accent);cursor:pointer;flex:none;';
      cb.checked=state.challenges.includes(c);
      cb.addEventListener('change',()=>{ if(cb.checked){ if(!state.challenges.includes(c)) state.challenges.push(c); } else { state.challenges=state.challenges.filter(x=>x!==c); } });
      lab.appendChild(cb); lab.appendChild(el('span',{style:'font-size:13.5px;color:#c4cde0;line-height:1.35;'}, esc(c)));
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
  const catColor=(v)=> v>=70?'#fb5d6b':v>=50?'#ff9f4a':v>=30?'#ffd166':'#3ddc97';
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
    if(s>=70){ tier='Critical risk'; color='#fb5d6b'; level='Level 1 → 2'; msg='Your profile shows significant unmanaged risk. Foundational controls and a structured security program should be prioritized immediately.'; }
    else if(s>=50){ tier='High risk'; color='#ff9f4a'; level='Level 2 → 3'; msg='Several gaps are likely leaving critical systems exposed. A targeted assessment will surface the highest impact fixes first.'; }
    else if(s>=30){ tier='Moderate risk'; color='#ffd166'; level='Level 3 → 4'; msg='You have some protections in place, but maturing detection and response will meaningfully reduce your exposure.'; }
    else { tier='Low risk'; color='#3ddc97'; level='Level 4 → 5'; msg='Your fundamentals look solid. Focus now shifts to optimization, monitoring depth, and continuous improvement.'; }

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
          '<span style="font-size:13.5px;color:#d4dcec;font-weight:500;">'+esc(c.label)+'</span>'+
          '<span style="font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:.5px;color:'+col+';">'+catWord(v)+'</span>'+
        '</div>'+
        '<div style="height:8px;border-radius:6px;background:rgba(120,150,210,.12);overflow:hidden;">'+
          '<div class="bd-fill" style="height:100%;width:0;border-radius:6px;background:'+col+';transition:width .9s cubic-bezier(.16,1,.3,1);"></div>'+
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
      recs.appendChild(el('div',{style:'font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:2px;color:var(--dim);margin-bottom:14px;'},'RECOMMENDED FIRST MOVES'));
      top.forEach(c=>{
        const r=REC_MAP[c.key];
        recs.appendChild(el('div',{style:'display:flex;gap:12px;align-items:flex-start;border:1px solid rgba(120,150,210,.14);border-radius:12px;background:rgba(7,11,22,.5);padding:13px 15px;margin-bottom:10px;'},
          '<span style="flex:none;margin-top:1px;"><svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true"><path d="M3 8.5h9M8.5 5l3.5 3.5L8.5 12" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'+
          '<span style="font-size:13.5px;line-height:1.5;color:#c4cde0;">'+esc(r.t)+' <span style="color:var(--accent);">'+esc(r.s)+'</span></span>'));
      });
    } else {
      recs.appendChild(el('div',{style:'border:1px solid rgba(61,220,151,.25);border-radius:12px;background:rgba(61,220,151,.06);padding:14px 16px;font-size:13.5px;line-height:1.55;color:#c4cde0;'},
        'No single domain stands out as high risk, which is a strong sign. The next step is keeping it that way with continuous monitoring and periodic review. <span style="color:var(--accent);">Security Strategy and Program Development</span>'));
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
  function sendContact(e){
    if(e&&e.preventDefault) e.preventDefault();
    sendContactEmail({
      'Name': ($('#cf-name')&&$('#cf-name').value)||'Not provided',
      'Company': ($('#cf-company')&&$('#cf-company').value)||'Not provided',
      'Email': ($('#cf-email')&&$('#cf-email').value)||'Not provided',
      'Phone': ($('#cf-phone')&&$('#cf-phone').value)||'Not provided',
      'Service interested in': ($('#cf-service')&&$('#cf-service').value)||'Not specified',
      'Message': ($('#cf-message')&&$('#cf-message').value)||'',
    });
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

  function generatePdf(){
    const r=state.result;
    if(!r){ return; }
    const lib=(window.jspdf&&window.jspdf.jsPDF)?window.jspdf.jsPDF:(window.jsPDF||null);
    if(!lib){ alert('The PDF generator could not load (it needs an internet connection). Please try again, or book a consultation and we\u2019ll email your report.'); return; }
    const doc=new lib({unit:'pt',format:'a4'});
    const W=595.28, M=48; let y=64;
    const ink=[20,28,46], muted=[95,107,136], accent=[34,150,200];
    const colFor=(v)=> v>=70?[220,70,90]:v>=50?[230,140,40]:v>=30?[210,160,40]:[40,170,120];

    doc.setFillColor(5,9,18); doc.rect(0,0,W,92,'F');
    doc.setFillColor(34,211,238); doc.circle(M+8,46,5,'F');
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

  let raf=null, ro=null;
  function manageCanvas(){
    const cv=document.getElementById('sq-net');
    const visible = state.page==='home' && cv && !reduceMotion;
    if(!visible){ if(raf){ cancelAnimationFrame(raf); raf=null; } if(ro){ ro.disconnect(); ro=null; } return; }
    if(raf) return;
    const ctx=cv.getContext('2d');
    let W=0,H=0,nodes=[]; const dpr=Math.min(window.devicePixelRatio||1,2); const accent='34,211,238';
    const resize=()=>{ const r=cv.getBoundingClientRect(); W=r.width; H=r.height; if(!W||!H) return; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); const count=Math.max(26,Math.min(64,Math.round(W*H/16000))); nodes=Array.from({length:count},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.6+.8})); };
    resize(); ro=new ResizeObserver(resize); ro.observe(cv);
    const tick=()=>{
      if(state.page!=='home'||!document.getElementById('sq-net')){ raf=null; if(ro){ro.disconnect();ro=null;} return; }
      ctx.clearRect(0,0,W,H);
      for(const n of nodes){ n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>W) n.vx*=-1; if(n.y<0||n.y>H) n.vy*=-1; }
      for(let i=0;i<nodes.length;i++){ for(let j=i+1;j<nodes.length;j++){ const a=nodes[i],b=nodes[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy); if(d<128){ const o=(1-d/128)*.5; ctx.strokeStyle='rgba('+accent+','+o.toFixed(3)+')'; ctx.lineWidth=.7; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); } } }
      for(const n of nodes){ ctx.fillStyle='rgba('+accent+',.85)'; ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,7); ctx.fill(); }
      raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
  }

  function setupSocGlow(){
    if(reduceMotion) return;
    const card=$('#soc-card'), glow=$('#soc-glow'); if(!card||!glow) return;
    card.addEventListener('pointermove',(e)=>{ const r=card.getBoundingClientRect(); glow.style.opacity='1'; glow.style.transform='translate('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px)'; });
    card.addEventListener('pointerleave',()=>{ glow.style.opacity='0'; });
  }

  function setupScrollProgress(){
    const bar=$('#scroll-prog');
    const onScroll=()=>{ const h=document.documentElement.scrollHeight-window.innerHeight; const p=h>0?(window.scrollY/h)*100:0; bar.style.width=Math.min(100,Math.max(0,p))+'%'; };
    window.addEventListener('scroll',onScroll,{passive:true}); window.addEventListener('resize',onScroll); onScroll();
  }

  function init(){
    setupReveal();
    renderNav(); renderTrust(); renderStats(); renderWhy(); renderCreds(); renderDifferentiators();
    renderOutcomes(); renderTT(); renderProof(); renderHomeFrameworks();
    renderServicesPreview(); renderApproach('approach-strip',false); renderApproach('approach-about',true);
    renderServicesFull(); renderIndustries(); renderFaq();
    renderRiskForm(); renderContact(); renderFooter(); renderMaturity();

    document.body.addEventListener('click',(e)=>{ const t=e.target.closest('[data-go]'); if(t) go(t.getAttribute('data-go')); });
    $('#burger').addEventListener('click',()=> mobileOpen?closeMobile():openMobile());
    $('#risk-form').addEventListener('submit', computeRisk);
    $('#risk-reset').addEventListener('click', resetRisk);
    $('#contact-form').addEventListener('submit', sendContact);
    $('#result-pdf').addEventListener('click', generatePdf);
    $('#result-book').addEventListener('click', bookConsultation);

    setupSocGlow(); setupScrollProgress();
    go('home');
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
