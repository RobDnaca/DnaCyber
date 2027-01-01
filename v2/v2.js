/* DNA Cyber portal v2: packages, 14-day Security Sprint, industry pages, request-a-call form, exit prompt.
   No data is sent anywhere by this page. "Request a call" prepares an email in the visitor's own email app. */
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const CFG = window.DNA_CONFIG || {}, PK = window.DNA_PACKAGES || [];
const G = () => window.DNA_GUIDES || [];
const guide = id => G().find(g => g.id === id);
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }};

/* ---------- packages ---------- */
function renderPackages() {
  const g = $('pkGrid'); if (!g) return;
  g.innerHTML = PK.map(p => `<article class="pk" style="--c:${p.accent}">
    <small>${esc(p.kind)}</small><h3>${esc(p.name)}</h3><p class="suits"><b>Who it suits:</b> ${esc(p.suits)}</p>
    <ul>${p.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="pk-foot"><span>Price on quotation</span><button class="btn" type="button" data-rq="package" data-pkg="${esc(p.name)}">Enquire</button></div></article>`).join('');
}

/* ---------- 14-day Security Sprint ---------- */
const DAYS = ['m365-authenticator', 'passkeys', 'password-manager', 'breach-check', 'email-forwarding', 'invoice-fraud', 'auto-updates',
  'ransomware-shield', 'disk-encryption', 'lost-phone', 'router-defaults', 'guest-wifi', 'staff-offboarding', 'breach-first-hour'];
const SK = 'dnaSprintV2';
function renderSprint() {
  const grid = $('spGrid'); if (!grid) return;
  const st = store.get(SK, {done: []}), done = new Set(st.done || []);
  grid.innerHTML = DAYS.map((id, i) => { const g = guide(id) || {title: id, mins: ''}; const d = done.has(id);
    return `<div class="sp-day ${d ? 'done' : ''}"><span class="d">Day ${i + 1}</span><h3>${esc(g.title)}</h3><span class="m">${g.mins ? esc(g.mins) + ' min' : ''}</span>
      <div class="sp-a"><a class="btn" href="#${esc(id)}">Open guide</a><button class="btn ${d ? 'on' : ''}" type="button" data-sp="${esc(id)}" aria-pressed="${d}">${d ? 'Done ✓' : 'Mark done'}</button></div></div>`; }).join('');
  const n = DAYS.filter(id => done.has(id)).length;
  $('spN').textContent = n; $('spRing').style.setProperty('--p', n / DAYS.length * 100);
  $('spEnd').hidden = n < DAYS.length;
}
function sprintIcs() {
  const pad = x => String(x).padStart(2, '0'), base = new Date(); base.setDate(base.getDate() + 1);
  const url = location.origin + location.pathname;
  const ev = DAYS.map((id, i) => { const d = new Date(base); d.setDate(base.getDate() + i); const day = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
    const g = guide(id) || {title: id};
    return ['BEGIN:VEVENT', `UID:dna-sprint-${day}-${i}@dnacyber.com.au`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART:${day}T090000`, `DTEND:${day}T091500`, `SUMMARY:DNA Cyber Security Sprint, day ${i + 1}: ${g.title.replace(/[,;]/g, ' ')}`,
      `DESCRIPTION:Today's 10-minute fix. Guide: ${url}#${id}`, `URL:${url}#${id}`, 'END:VEVENT'].join('\r\n'); });
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DNA Cyber//Security Sprint//EN', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], {type: 'text/calendar'})); a.download = 'DNA-Cyber-Security-Sprint.ics';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------- industries ---------- */
const IND = [
  {id: 'accounting', name: 'Accounting firms', preset: 'Accounting or finance', pkg: 'resilience',
   intro: 'You hold tax file numbers, bank details and the financial picture of every client. That makes your inbox and your software a prime target.',
   risks: ['Fake invoices and changed bank details, sent to you and in your name to your clients',
           'Takeover of email and practice or accounting software accounts',
           'New AML/CTF tranche 2 obligations for accountants, including how you protect client information'],
   guides: ['invoice-fraud', 'accounting-software', 'm365-authenticator', 'aml-tranche2', 'email-forwarding']},
  {id: 'medical', name: 'Medical and allied health', preset: 'Allied health or medical', pkg: 'resilience',
   intro: 'Health information is sensitive information under the Privacy Act, and a breach likely to cause serious harm must be reported under the Notifiable Data Breaches scheme.',
   risks: ['Ransomware that locks patient records and stops appointments',
           'Shared front-desk computers and logins that never change when staff leave',
           'Lost or stolen laptops and phones holding patient information'],
   guides: ['ransomware-shield', 'disk-encryption', 'staff-offboarding', 'breach-first-hour', 'password-manager']},
  {id: 'retail', name: 'Retail and eCommerce', preset: 'Retail or eCommerce', pkg: 'managed',
   intro: 'Your online store, payment accounts and social pages are how customers find and pay you. Losing one for a week hurts.',
   risks: ['Takeover of store, payment and social media admin accounts',
           'Customer Wi-Fi on the same network as your point-of-sale and office devices',
           'QR code, refund and fake supplier scams aimed at busy staff'],
   guides: ['passkeys', 'guest-wifi', 'facebook-page', 'instagram-security', 'qr-scams']},
  {id: 'professional', name: 'Professional services', preset: 'Professional services', pkg: 'protection',
   intro: 'Consultants, agencies, engineers and advisers live in email and shared files, often from home, cafés and client sites.',
   risks: ['Business email compromise leading to fake invoices sent to your clients',
           'Working on public Wi-Fi and from unmanaged home devices',
           'Old app connections and shared links that still reach client files'],
   guides: ['m365-authenticator', 'hotspot-vs-cafe', 'third-party-access', 'deepfake-voice', 'ai-chatbots']}
];
let indCur = 0;
function renderInd() {
  const tabs = $('inTabs'); if (!tabs) return;
  tabs.innerHTML = IND.map((x, i) => `<button type="button" role="tab" aria-selected="${i === indCur}" data-ind="${i}">${esc(x.name)}</button>`).join('');
  const x = IND[indCur], p = PK.find(k => k.id === x.pkg);
  $('inPanel').innerHTML = `<div class="in-a"><h3>${esc(x.name)}</h3><p>${esc(x.intro)}</p>
      <h4>Your biggest risks</h4><ul class="in-risks">${x.risks.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      <div class="in-acts"><button class="btn pri" type="button" data-hcind="${esc(x.preset)}">Take the health check for ${esc(x.name.toLowerCase())}</button>
      ${p ? `<button class="btn" type="button" data-rq="package" data-pkg="${esc(p.name)}">Ask about ${esc(p.name)}</button>` : ''}</div></div>
    <div class="in-b"><h4>Start with these guides</h4>${x.guides.map(id => { const g = guide(id); return g ? `<a class="in-g" href="#${esc(id)}"><span>${esc(g.title)}</span><small>${esc(g.mins)} min${g.video ? ' · video' : ''}</small></a>` : ''; }).join('')}</div>`;
}
function indFromHash() { const m = /^#for-(\w+)$/.exec(location.hash); if (!m) return; const i = IND.findIndex(x => x.id === m[1]); if (i < 0) return; indCur = i; renderInd(); $('industries')?.scrollIntoView({behavior: 'smooth'}); }

/* ---------- request a call ---------- */
const TOPIC = {review: 'Free 15-minute review of my health check results', call: '20-minute security review call', package: 'Enquiry about a DNA Cyber package',
  diy: 'Help setting something up for my team', sprint: 'Security Sprint review', send: 'Please send me my full report and action plan', other: 'General enquiry'};
function request(o = {}) {
  closeOverlays();
  const t = o.topic && TOPIC[o.topic] ? o.topic : 'review'; $('rqTopic').value = t;
  const msg = $('rqMsg');
  if (o.pkg) msg.value = (o.topic === 'package' ? 'Interested in: ' : 'Help with: ') + o.pkg;
  const r = window.DNA_HC?.result?.(); $('rqResWrap').hidden = !r;
  $('rqForm').hidden = false; $('rqDone').hidden = true;
  $('request').scrollIntoView({behavior: 'smooth', block: 'start'});
  setTimeout(() => $('rqName').focus({preventScroll: true}), 500);
}
function closeOverlays() {
  const pl = $('player'); if (pl && !pl.hidden) $('pClose')?.click();
  const hc = $('hc'); if (hc && !hc.hidden) $('hcClose')?.click();
  $('exitM')?.remove();
}
function submitRequest(e) {
  e.preventDefault();
  const v = id => $(id).value.trim(), err = $('rqErr');
  if (!v('rqName')) { err.textContent = 'Please add your name.'; $('rqName').focus(); return; }
  if (!v('rqPhone') && !v('rqEmail')) { err.textContent = 'Add a phone number or an email so we can reach you.'; $('rqPhone').focus(); return; }
  if (v('rqEmail') && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('rqEmail'))) { err.textContent = 'That email address doesn’t look right.'; $('rqEmail').focus(); return; }
  if (!$('rqOk').checked) { err.textContent = 'Please tick the box so we may contact you.'; return; }
  err.textContent = '';
  const r = !$('rqResWrap').hidden && $('rqRes').checked ? window.DNA_HC?.result?.() : null;
  const topic = TOPIC[$('rqTopic').value] || TOPIC.other;
  const body = [`Request: ${topic}`, `Name: ${v('rqName')}`, v('rqBiz') && `Business: ${v('rqBiz')}`, v('rqPhone') && `Phone: ${v('rqPhone')}`,
    v('rqEmail') && `Email: ${v('rqEmail')}`, `Best time: ${v('rqTime')}`, v('rqMsg') && `\n${v('rqMsg')}`, r && `\n${r.summary}`,
    '\nSent from the DNA Cyber Cyber Risk Action Centre. I agree DNA Cyber may contact me about this request.'].filter(Boolean).join('\n');
  const subject = `${topic}${v('rqBiz') ? ' - ' + v('rqBiz') : ''}`;
  const done = $('rqDone');
  const mail = CFG.email ? `mailto:${encodeURIComponent(CFG.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : '';
  done.innerHTML = `<h3>Almost done</h3>
    ${CFG.email ? `<p>Nothing has been sent yet. Press the button to open your email app with your request filled in, then press send.</p>
      <div class="rq-btns"><a class="btn pri" href="${esc(mail)}" id="rqMail">Open my email to send it</a><button class="btn" type="button" id="rqCopy">Copy the details</button></div>
      <p class="rq-alt">Or email <b>${esc(CFG.email)}</b> yourself, or call <a href="tel:${esc(CFG.tel)}">${esc(CFG.phone)}</a>.</p>`
    : `<p>Call us on <a href="tel:${esc(CFG.tel)}"><b>${esc(CFG.phone)}</b></a> and mention your request, or copy the details below to send them to us.</p>
      <div class="rq-btns"><a class="btn pri" href="tel:${esc(CFG.tel)}">Call ${esc(CFG.phone)}</a><button class="btn" type="button" id="rqCopy">Copy the details</button></div>`}
    <pre class="rq-pre" id="rqPre"></pre><button class="btn" type="button" id="rqEditBtn">Change my request</button>`;
  $('rqPre').textContent = body;
  $('rqForm').hidden = true; done.hidden = false;
  $('rqCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(body); $('rqCopy').textContent = 'Copied'; } catch (x) { $('rqCopy').textContent = 'Select the text below to copy'; } });
  $('rqEditBtn').addEventListener('click', () => { $('rqForm').hidden = false; done.hidden = true; });
}

/* ---------- exit prompt (desktop, once per visit) ---------- */
const bornAt = Date.now();
function exitPrompt() {
  try { if (sessionStorage.getItem('dnaExit')) return; sessionStorage.setItem('dnaExit', '1'); } catch (e) { return; }
  const r = window.DNA_HC?.result?.();
  const m = document.createElement('div'); m.id = 'exitM'; m.className = 'exitm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'exitH');
  m.innerHTML = `<div class="exitbox"><button class="iconbtn x" type="button" data-exit aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    ${r ? `<h3 id="exitH">Before you go: want a free review of your ${r.score}/100 result?</h3><p>A specialist will talk you through your top priorities in 15 minutes. No obligation.</p>
      <div class="rq-btns"><button class="btn pri" type="button" data-rq="review">Request my free review</button><button class="btn" type="button" data-exit>No thanks</button></div>`
    : `<h3 id="exitH">Before you go: how exposed is your business?</h3><p>Get your free cyber-risk score, top five weaknesses and an action plan in about six minutes. Nothing is sent to us.</p>
      <div class="rq-btns"><button class="btn pri" type="button" data-exithc>Start the free health check</button><button class="btn" type="button" data-exit>No thanks</button></div>`}</div>`;
  document.body.appendChild(m); m.querySelector('.btn.pri').focus();
}
document.addEventListener('mouseout', e => {
  if (e.relatedTarget || e.clientY > 0 || Date.now() - bornAt < 12000 || !matchMedia('(pointer:fine)').matches) return;
  if (!$('player')?.hidden || !($('hc')?.hidden ?? true) || $('exitM')) return;
  exitPrompt();
});

/* ---------- wiring ---------- */
document.addEventListener('click', e => {
  if (e.target.closest('#hc')) return; // the health check handles its own buttons
  const rq = e.target.closest('[data-rq]'); if (rq) { e.preventDefault(); request({topic: rq.dataset.rq, pkg: rq.dataset.pkg}); return; }
  const sp = e.target.closest('[data-sp]');
  if (sp) { const st = store.get(SK, {done: []}), d = new Set(st.done || []); d.has(sp.dataset.sp) ? d.delete(sp.dataset.sp) : d.add(sp.dataset.sp); store.set(SK, {done: [...d]}); renderSprint(); return; }
  if (e.target.closest('#spReset')) { store.set(SK, {done: []}); renderSprint(); return; }
  if (e.target.closest('#spIcs')) { sprintIcs(); return; }
  const it = e.target.closest('[data-ind]'); if (it) { indCur = +it.dataset.ind; renderInd(); try { history.replaceState(null, '', '#for-' + IND[indCur].id); } catch (x) {} return; }
  const hi = e.target.closest('[data-hcind]'); if (hi) { window.DNA_HC?.preset?.(hi.dataset.hcind); window.DNA_HC?.open?.(); return; }
  if (e.target.closest('[data-exit]')) { $('exitM')?.remove(); return; }
  if (e.target.closest('[data-exithc]')) { $('exitM')?.remove(); window.DNA_HC?.open?.(); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('exitM')) $('exitM').remove(); });
$('rqForm')?.addEventListener('submit', submitRequest);
addEventListener('hashchange', indFromHash);
window.DNA_V2 = {request};
renderPackages(); renderSprint(); renderInd(); indFromHash();
}
