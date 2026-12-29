// Sequora GRC template generator: Information Security Policy, Acceptable Use Policy, Incident Response Plan
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  AlignmentType, HeadingLevel, LevelFormat, Header, Footer, PageNumber, BorderStyle, PageBreak, TabStopType,
} = require('docx');

const NAVY = '0B2545', TEAL = '0E7490', MUTED = '5B6B7F', GUIDE_BG = 'EAF6F8', LINE = 'C9D3DE';
const W = 9360; // content width (Letter, 1" margins)

// --- inline markup: [Placeholder] is highlighted, **bold** is bold -------------
function runs(text, base = {}) {
  const out = [];
  const re = /(\[[^\]]+\]|\*\*[^*]+\*\*)/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('[')) out.push(new TextRun({ text: t, ...base, color: TEAL, bold: true }));
    else out.push(new TextRun({ text: t.slice(2, -2), ...base, bold: true }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}
const P = (t, o = {}) => new Paragraph({ children: runs(t), spacing: { after: 120 }, ...o });
const B = (t, level = 0) => new Paragraph({ children: runs(t), numbering: { reference: 'bullets', level }, spacing: { after: 60 } });
const N = (t, ref) => new Paragraph({ children: runs(t), numbering: { reference: ref, level: 0 }, spacing: { after: 60 } });
const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });

// Guidance box: shaded paragraph with a left rule, to delete before use
const G = (t) => new Paragraph({
  children: [new TextRun({ text: 'Guidance: ', bold: true, color: TEAL, size: 19 }), ...runs(t, { italics: true, color: '334155', size: 19 })],
  shading: { type: ShadingType.CLEAR, fill: GUIDE_BG, color: 'auto' },
  border: { left: { style: BorderStyle.SINGLE, size: 18, color: TEAL, space: 8 } },
  spacing: { before: 60, after: 160 }, indent: { left: 120, right: 120 },
});

const border = { style: BorderStyle.SINGLE, size: 4, color: LINE };
const borders = { top: border, bottom: border, left: border, right: border };
function table(rows, widths, header = true) {
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths: widths,
    rows: rows.map((r, i) => new TableRow({
      tableHeader: header && i === 0, cantSplit: true,
      children: r.map((c, j) => new TableCell({
        borders, width: { size: widths[j], type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        shading: header && i === 0 ? { type: ShadingType.CLEAR, fill: NAVY, color: 'auto' } : (!header && j === 0 ? { type: ShadingType.CLEAR, fill: 'F1F5F9', color: 'auto' } : undefined),
        children: [new Paragraph({ children: runs(c, header && i === 0 ? { bold: true, color: 'FFFFFF', size: 19 } : (!header && j === 0 ? { bold: true, size: 20 } : { size: 20 })) })],
      })),
    })),
  });
}
const gap = () => new Paragraph({ children: [], spacing: { after: 120 } });

// --- shared front matter and back matter ------------------------------------
function cover(title, code, purposeLine) {
  return [
    new Paragraph({ children: [new TextRun({ text: '[ORGANISATION NAME]', bold: true, color: TEAL, size: 22 })], spacing: { after: 120 } }),
    new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(title)] }),
    new Paragraph({ children: [new TextRun({ text: purposeLine, color: MUTED, size: 22 })], spacing: { after: 240 } }),
    table([
      ['Document ID', `[${code}-001]`], ['Version', '[1.0]'], ['Classification', '[Internal]'],
      ['Document owner', '[Name, role]'], ['Approved by', '[Name, role, e.g. Managing Director]'],
      ['Effective date', '[DD Month YYYY]'], ['Next review date', '[DD Month YYYY, at least annually]'],
    ], [2600, 6760], false),
    gap(),
    G('This is a sample template from Sequora Security Solutions. Replace every [highlighted placeholder], delete these guidance boxes, and adapt the content to how your organisation actually works. A policy nobody can follow is worse than a short one that people do follow. This template is not legal advice; have it reviewed for your sector and any contractual or regulatory obligations.'),
  ];
}
function history() {
  return [
    H1('Document history'),
    table([['Version', 'Date', 'Author', 'Summary of changes'], ['[1.0]', '[DD/MM/YYYY]', '[Name]', 'First issue'], ['', '', '', '']], [1300, 1900, 2400, 3760]),
  ];
}
function approval(acknowledge) {
  const rows = [['Role', 'Name', 'Signature', 'Date'], ['Approved by', '[Name]', '', ''], ['Document owner', '[Name]', '', '']];
  const out = [H1('Approval'), table(rows, [2200, 2800, 2600, 1760])];
  if (acknowledge) out.push(gap(), H2('Employee acknowledgement'),
    P('I have read and understood this policy and agree to follow it. I understand that breaches may lead to disciplinary action.'),
    table([['Employee name', ''], ['Signature', ''], ['Date', '']], [2600, 6760], false));
  return out;
}

// --- the three documents ------------------------------------------------------
const DOCS = [
  {
    file: 'Information-Security-Policy-Template.docx', title: 'Information Security Policy', code: 'ISP',
    line: 'The top-level policy that sets out how [Organisation Name] protects its information and systems.',
    body: () => [
      H1('1. Purpose'),
      P('This policy sets out [Organisation Name]\'s commitment to protecting the confidentiality, integrity and availability of the information it holds, including the personal information of clients, patients and staff. It establishes the principles that all other security procedures follow.'),
      H1('2. Scope'),
      P('This policy applies to all employees, contractors, temporary staff and third parties who access [Organisation Name]\'s information or systems, wherever they work. It covers all information in any form (electronic, paper or spoken) and all devices, networks, cloud services and applications used for business.'),
      H1('3. Roles and responsibilities'),
      table([
        ['Role', 'Responsibilities'],
        ['[Managing Director / Owner]', 'Accountable for information security. Approves this policy and provides resources.'],
        ['[Security Lead / IT Manager]', 'Maintains this policy, manages security controls, reports risks and incidents to management.'],
        ['[IT provider, if outsourced]', 'Implements and operates technical controls as agreed in the service contract.'],
        ['Managers', 'Ensure their teams understand and follow this policy; approve access for their staff.'],
        ['All staff', 'Follow this policy and the Acceptable Use Policy; report suspected incidents immediately.'],
      ], [2900, 6460]),
      G('In a small business one person may hold several roles. Name real people, not just job titles, so everyone knows who to call.'),
      H1('4. Policy statements'),
      H2('4.1 Risk management'),
      B('Information security risks are identified, recorded in a risk register and reviewed at least [annually] and after significant changes.'),
      B('Risks are treated according to their impact on the business, and residual risks are accepted by [Managing Director].'),
      H2('4.2 Access control'),
      B('Every user has their own account. Shared accounts are not permitted except where documented and approved.'),
      B('Access is granted on a least-privilege basis and approved by the user\'s manager.'),
      B('Multi-factor authentication (MFA) is required for email, remote access, cloud services and all administrator accounts.'),
      B('Access is removed on the last working day of anyone leaving, and reviewed every [6 months].'),
      H2('4.3 Asset management'),
      B('An inventory of devices, systems and key information is kept and updated when equipment is bought, moved or disposed of.'),
      B('Devices and media are wiped or destroyed securely before disposal or reuse.'),
      H2('4.4 Protecting devices and networks'),
      B('All computers run supported operating systems with automatic security updates and endpoint protection.'),
      B('The office network is protected by a business firewall. Guest Wi-Fi is separated from business systems.'),
      B('Laptops and mobile devices that hold business data use full-disk encryption and a screen lock.'),
      H2('4.5 Data protection and classification'),
      P('Information is classified as **Public**, **Internal** or **Confidential**. Personal and sensitive personal information (for example health, financial or identity information) is always Confidential and is handled in line with the General Privacy Principles of the Trinidad and Tobago Data Protection Act, 2011.'),
      H2('4.6 Backup and recovery'),
      B('Critical data is backed up [daily]. At least one copy is kept offline or immutable, out of reach of ransomware.'),
      B('Restores are tested at least every [quarter], and results recorded.'),
      H2('4.7 Suppliers'),
      B('Suppliers with access to our systems or data agree in writing to protect it, and their access is limited and reviewed.'),
      H2('4.8 Awareness and training'),
      B('All staff complete security awareness training on joining and at least [annually], covering phishing, payment fraud and safe data handling.'),
      H2('4.9 Incident management'),
      B('Suspected security incidents are reported immediately to [Security Lead, phone] and handled according to the Incident Response Plan.'),
      H1('5. Compliance'),
      P('Compliance with this policy may be checked through reviews, audits and monitoring of systems in line with applicable law. Breaches may result in disciplinary action, up to and including dismissal, and may be reported to the authorities where the law requires.'),
      H1('6. Exceptions'),
      P('Any exception must be requested in writing, assessed for risk, approved by [Managing Director] and recorded with an expiry date.'),
      H1('7. Related documents'),
      B('Acceptable Use Policy'), B('Incident Response Plan'), B('[Backup and Recovery Procedure]'), B('[Access Control Procedure]'),
      H1('8. Framework alignment'),
      P('This policy supports NIST CSF 2.0 (GV.PO Policy) and ISO/IEC 27001:2022 Annex A 5.1 (Policies for information security).', { spacing: { after: 120 } }),
      G('Framework references help when clients or auditors ask how you align to a standard. Alignment is not certification.'),
    ],
    ack: false,
  },
  {
    file: 'Acceptable-Use-Policy-Template.docx', title: 'Acceptable Use Policy', code: 'AUP',
    line: 'The rules every person must follow when using [Organisation Name]\'s systems, devices and information.',
    body: () => [
      H1('1. Purpose'),
      P('This policy explains what is and is not acceptable when using [Organisation Name]\'s computers, phones, email, internet, cloud services and information. It protects our clients, our staff and the business from security incidents, fraud and legal problems.'),
      H1('2. Scope'),
      P('This policy applies to all employees, contractors, interns and visitors who use our systems, and to personal devices used for work (see section 6).'),
      H1('3. General principles'),
      B('Our systems are provided for business purposes. Limited personal use is allowed if it is reasonable, does not interfere with work and follows this policy.'),
      B('You are responsible for everything done using your account.'),
      B('Information you create or handle at work belongs to [Organisation Name].'),
      G('State clearly whether personal use is allowed. If you monitor systems, say so here and make sure monitoring is proportionate and lawful.'),
      H1('4. Accounts and passwords'),
      B('Never share your password or MFA codes with anyone, including IT staff or managers. [Organisation Name] will never ask for them.'),
      B('Use a long, unique passphrase for each account, ideally stored in the approved password manager: [name of password manager].'),
      B('Approve an MFA prompt only when you have just signed in yourself.'),
      B('Lock your screen (Windows key + L) whenever you leave your device.'),
      H1('5. Email, messaging and the internet'),
      B('Be cautious with unexpected links, attachments and requests, even from people you know. Report suspicious messages to [Security Lead / email].'),
      B('**Never change a supplier\'s or client\'s bank details, or make an urgent payment, based on an email, WhatsApp or text message alone.** Verify by phone using a number you already hold, and get a second approval.'),
      B('Do not use personal email or messaging accounts to send Confidential business information.'),
      B('Do not access, download or share illegal, offensive, discriminatory or sexually explicit material.'),
      B('Do not install software, browser extensions or apps on work devices without approval from [IT contact].'),
      H1('6. Devices'),
      B('Keep work devices physically secure. Never leave them unattended in vehicles or public places.'),
      B('Report lost or stolen devices immediately to [Security Lead, phone], day or night.'),
      B('Do not disable antivirus, updates, encryption or other security settings.'),
      B('Personal devices may be used for work email only if they have a screen lock, are kept up to date and [are enrolled in device management].'),
      B('Do not connect unknown USB drives to work devices.'),
      H1('7. Handling information'),
      B('Access only the information you need for your job.'),
      B('Do not store client, patient or financial information on personal devices or personal cloud accounts.'),
      B('Share files using approved services ([e.g. Microsoft 365 / Google Workspace]) and only with the people who need them.'),
      B('Clear your desk of Confidential papers and shred them when no longer needed.'),
      B('Take care with AI tools: do not paste Confidential or personal information into public AI services unless approved.'),
      H1('8. Remote working and public Wi-Fi'),
      B('Use the company VPN [if provided] on public or shared networks.'),
      B('Make sure others cannot see your screen or overhear Confidential calls.'),
      H1('9. Social media'),
      B('Do not post Confidential information, client details or photos that reveal systems, screens or office security.'),
      B('Make clear that personal views are your own.'),
      H1('10. Reporting'),
      P('Report anything suspicious straight away, even if you think you made a mistake. Early reporting limits the damage, and **no one will be disciplined for honestly reporting an incident they caused by accident.**'),
      table([['What to report', 'Who to contact'], ['Suspicious email, call or message', '[Name, email]'], ['Clicked a link or entered a password on a fake page', '[Name, phone]: immediately'], ['Lost or stolen device', '[Name, phone]: immediately'], ['Money sent to the wrong account', '[Finance lead] and the bank\'s fraud line: immediately']], [5000, 4360]),
      H1('11. Breaches of this policy'),
      P('Breaches may lead to withdrawal of access and disciplinary action, up to and including dismissal. Illegal activity may be reported to the police.'),
      G('Have every staff member sign the acknowledgement below on joining and whenever the policy changes. Keep the signed copies.'),
    ],
    ack: true,
  },
  {
    file: 'Incident-Response-Plan-Template.docx', title: 'Incident Response Plan', code: 'IRP',
    line: 'Who does what, who to call and how [Organisation Name] recovers when a cyber incident happens.',
    body: () => [
      H1('1. Purpose and scope'),
      P('This plan helps [Organisation Name] respond quickly and calmly to cyber security incidents such as phishing, account takeover, ransomware, payment fraud, lost devices and data leaks. It applies to all systems, data and staff.'),
      G('Print this plan and keep a copy offline. During ransomware or an email compromise you may not be able to reach your files or email.'),
      H1('2. Incident response team and contacts'),
      table([
        ['Role', 'Name', 'Phone', 'Backup person'],
        ['Incident lead', '[Name]', '[Phone]', '[Name, phone]'],
        ['Management decision-maker', '[Name]', '[Phone]', '[Name, phone]'],
        ['IT support / provider', '[Company, name]', '[Phone]', '[24/7 number]'],
        ['Communications', '[Name]', '[Phone]', '[Name, phone]'],
        ['Legal adviser', '[Firm, name]', '[Phone]', ''],
      ], [2600, 2300, 1900, 2560]),
      H2('External contacts'),
      table([
        ['Organisation', 'When to contact', 'Contact details'],
        ['Bank fraud line', 'Any unauthorised payment: immediately', '[Number from back of card / bank website]'],
        ['TT-CSIRT', 'Significant cyber incidents', '[Contact details from official site]'],
        ['TTPS (police)', 'Fraud, extortion, theft', '[Nearest station / unit contact]'],
        ['Cyber insurer', 'As soon as an incident is suspected', '[Policy number, claims line]'],
        ['Sequora Security Solutions', 'Incident support', 'info@sequorasecurity.com · +1 (868) 686-0404'],
        ['[Central Bank of T&T]', '[Regulated financial institutions only: initial notice within 24 hours, full report within 72 hours]', '[Contact]'],
      ], [2500, 3600, 3260]),
      G('Verify every number before you finalise this plan, and test that they work. Get bank and police numbers only from official sources.'),
      H1('3. Severity levels'),
      table([
        ['Level', 'Description', 'Response'],
        ['SEV-1 Critical', 'Operations stopped, money lost, ransomware spreading, or sensitive data confirmed exposed', 'Whole team now; management decides on notifications'],
        ['SEV-2 High', 'Account or device confirmed compromised; sensitive data possibly exposed', 'Incident lead and IT within [1 hour]'],
        ['SEV-3 Moderate', 'Suspicious activity, contained quickly, no evidence of data access', 'IT within [1 business day]'],
        ['SEV-4 Low', 'Failed attempt, e.g. phishing reported and nobody clicked', 'Log it and share the lesson'],
      ], [1800, 4400, 3160]),
      H1('4. Response phases'),
      H2('4.1 Detect and report'),
      N('Anyone who suspects an incident reports it immediately to the incident lead. Do not try to investigate alone.', 'p1'),
      N('The incident lead records the time, what was seen, and who reported it in the incident log (section 6).', 'p1'),
      H2('4.2 Assess'),
      N('Decide what type of incident it is and its severity (section 3).', 'p2'),
      N('Identify affected systems, accounts, data and people.', 'p2'),
      H2('4.3 Contain'),
      N('**Money in motion:** call the bank\'s fraud line first.', 'p3'),
      N('**Ransomware or malware:** disconnect affected devices from the network (unplug cable, turn off Wi-Fi), but do not switch them off. Disconnect backups.', 'p3'),
      N('**Compromised account:** reset the password from a clean device, sign out all sessions, check MFA methods, inbox rules and forwarding.', 'p3'),
      N('**Lost device:** remotely lock or wipe it and revoke its sessions.', 'p3'),
      H2('4.4 Preserve evidence'),
      B('Take screenshots and photos (ransom notes, messages, sender addresses). Keep emails; do not delete them.'),
      B('Do not wipe or rebuild devices until evidence has been saved, unless instructed by your incident responder.'),
      H2('4.5 Eradicate and recover'),
      B('Find and close the way the attacker got in before restoring systems.'),
      B('Rebuild infected devices from clean media; restore data from backups and check it.'),
      B('Monitor closely for [2 weeks] after recovery.'),
      H2('4.6 Notify'),
      P('Management decides, with legal advice where needed, who must be told: the bank, police, TT-CSIRT, insurer, regulators, and affected clients or staff. Notification is strongly recommended whenever people could be harmed, for example by fraud or the exposure of health information.'),
      G('Trinidad and Tobago\'s Data Protection Act is only partly in force, so most private businesses currently have no general legal duty to report breaches. Contracts, sector regulators and foreign laws (e.g. GDPR for EU clients) may still require it. Check with your lawyer.'),
      H2('4.7 Learn'),
      B('Within [2 weeks], hold a short review: what happened, what worked, what to improve. Update this plan and your risk register.'),
      H1('5. Quick-reference playbooks'),
      table([
        ['Incident', 'First three actions'],
        ['Password entered on a fake page', '1. Reset password from a clean device  2. Sign out all sessions  3. Check inbox rules and forwarding'],
        ['Ransom note / files encrypted', '1. Disconnect from network (don\'t power off)  2. Disconnect backups  3. Call incident lead and IT'],
        ['Payment to a fraudster', '1. Call the bank fraud line  2. Report to police  3. Check how the request arrived'],
        ['Lost laptop or phone', '1. Remote lock / wipe  2. Revoke sessions, change passwords  3. List the data it held'],
        ['Data sent to the wrong person', '1. Recall or remove access  2. Ask the recipient to delete it  3. Assess who is affected'],
      ], [3000, 6360]),
      H1('6. Incident log'),
      table([['Date / time', 'Event or action taken', 'By whom'], ['', '', ''], ['', '', ''], ['', '', ''], ['', '', '']], [2000, 5560, 1800]),
      H1('7. Testing and review'),
      B('Run a tabletop exercise at least [annually], walking through one scenario from section 5.'),
      B('Review this plan after every SEV-1 or SEV-2 incident and at least [annually].'),
      P('This plan supports NIST CSF 2.0 (RS Respond, RC Recover), NIST SP 800-61 Rev. 3 and ISO/IEC 27001:2022 Annex A 5.24–5.28.', { spacing: { before: 120 } }),
    ],
    ack: false,
  },
];

function build(d) {
  const numbering = { config: [
    { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
    ...['p1', 'p2', 'p3'].map((r) => ({ reference: r, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] })),
  ] };
  return new Document({
    creator: 'Sequora Security Solutions', title: d.title, description: 'Sample template',
    styles: {
      default: { document: { run: { font: 'Arial', size: 21, color: '1E293B' }, paragraph: { spacing: { line: 276 } } } },
      paragraphStyles: [
        { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: 'Arial', size: 48, bold: true, color: NAVY }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 28, bold: true, color: NAVY }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: 'Arial', size: 23, bold: true, color: TEAL }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 1 } },
      ],
    },
    numbering,
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1300, left: 1440, right: 1440 } } },
      headers: { default: new Header({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: W }],
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: LINE, space: 4 } },
        children: [new TextRun({ text: '[Organisation Name]', size: 16, color: MUTED }), new TextRun({ text: `\t${d.title}  ·  [Internal]`, size: 16, color: MUTED })],
      })] }) },
      footers: { default: new Footer({ children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: W }],
        children: [new TextRun({ text: 'Template by Sequora Security Solutions · sequorasecurity.com · Adapt before use; not legal advice', size: 15, color: MUTED }),
          new TextRun({ children: ['\tPage ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES], size: 15, color: MUTED })],
      })] }) },
      children: [...cover(d.title, d.code, d.line), new Paragraph({ children: [new PageBreak()] }), ...d.body(), ...history(), ...approval(d.ack)],
    }],
  });
}

(async () => {
  fs.mkdirSync('out', { recursive: true });
  for (const d of DOCS) {
    fs.writeFileSync('out/' + d.file, await Packer.toBuffer(build(d)));
    console.log('wrote', d.file);
  }
})();
