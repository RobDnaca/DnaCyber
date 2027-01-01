/* DNA Cyber portal v2: business health check and Cyber Risk Action Centre.
   Runs entirely in the browser: answers are scored here and the PDF is made here.
   The business name is held only in this page's memory: it is never sent, stored or put in the address bar. */
{
const Q = window.DNA_QUESTIONS;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SHIELD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 4.5 5.8v5.7c0 4.9 3.2 8.2 7.5 9.7 4.3-1.5 7.5-4.8 7.5-9.7V5.8z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
/* Where guide links in the PDF point. On DNA's own site they use the page's address; elsewhere the portal preview. */
const PORTAL_URL = /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.origin + location.pathname : 'https://dnacyber.com.au/';
const CFG = window.DNA_CONFIG || {phone: '02 9064 4400', tel: '+61290644400'}, PK = window.DNA_PACKAGES || [];
const HASH = 'health-check';

/* ---------- scoring (same rules as the original engine, without domain checks) ---------- */
const GRADES = [[85,'A','Low risk'],[70,'B','Moderate risk'],[55,'C','Elevated risk'],[40,'D','High risk'],[0,'F','Critical risk']];
/* Answer values are in tenths, so sum in whole tenths: exact, and identical in every browser. */
const avg = rows => { const w = rows.reduce((a, r) => a + r.weight, 0); if (!w) return null; const t = rows.reduce((a, r) => a + r.weight * Math.round(r.value * 10), 0); return Math.floor(100 * t / w + 0.5) / 10; };
function score(answers) {
  const per = Q.questions.filter(q => q.id in answers).map(q => { const [label, value] = q.options[answers[q.id]];
    return {q, id: q.id, area: q.area, weight: q.weight, critical: q.critical, e8: q.e8, value: +value, answer: label, unsure: /^not sure/i.test(label)}; });
  const areas = Q.areas.map(a => ({id: a.id, name: a.name, score: avg(per.filter(r => r.area === a.id))}));
  const e8 = Q.essential_eight.map(c => { const s = avg(per.filter(r => r.e8.includes(c.id))); return {name: c.name, score: s, status: s === null ? null : s >= 85 ? 'Strong' : s >= 50 ? 'Partial' : 'Weak'}; });
  const fixes = per.filter(r => r.value < 1).map(r => ({id: r.id, ...r.q.fix, critical: r.critical && r.value < 0.5, answer: r.answer,
    impact: Math.round(r.weight * (1 - r.value) * (r.critical ? 2 : 1) * 1000) / 1000}))
    .sort((a, b) => (b.impact - a.impact) || ((a.effort === 'Quick win' ? 0 : 1) - (b.effort === 'Quick win' ? 0 : 1)) || (a.id < b.id ? -1 : 1));
  const overall = avg(per);
  let [grade, band] = GRADES.find(g => overall >= g[0]).slice(1), capped = false;
  if (fixes.some(f => f.critical) && 'AB'.includes(grade)) { grade = 'C'; band = 'Elevated risk'; capped = true; }
  return {overall, grade, band, capped, areas, e8, fixes, answered: per.length, total: Q.questions.length, unsure: per.filter(r => r.unsure).length};
}

/* ---------- state (name kept in memory only) ---------- */
let S = {view: 'start', area: 0, answers: {}}, NAME = '', TEAM = '', IND = '', PLAT = '', INS = '', R = null, REF = '', lastFocus = null;
let DL = null;
try { window.claude?.use?.('downloads').then(d => { DL = d; }).catch(() => {}); } catch (e) {}

/* ---------- overlay ---------- */
const box = document.createElement('div');
box.className = 'hc'; box.id = 'hc'; box.hidden = true;
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Business cyber health check');
box.innerHTML = `<div class="hc-bar"><img src="../logo.png" alt="DNA Cyber Security"><span>Cyber Risk Action Centre</span>
  <button class="iconbtn" type="button" id="hcClose" aria-label="Close the health check"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="hc-main" id="hcView"></div>`;
document.body.appendChild(box);
const V = $('hcView');

function open() {
  if (!box.hidden) return;
  lastFocus = document.activeElement;
  box.hidden = false; document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => box.classList.add('show'));
  render(); $('hcClose').focus({preventScroll: true});
  try { if (location.hash !== '#' + HASH) history.replaceState(null, '', '#' + HASH); } catch (e) {}
}
function close(keepHash) {
  if (box.hidden) return;
  box.classList.remove('show'); document.body.style.overflow = '';
  setTimeout(() => { box.hidden = true; }, 250);
  if (!keepHash) try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  lastFocus?.focus?.({preventScroll: true});
}
$('hcClose').addEventListener('click', () => close());
document.addEventListener('click', e => { const t = e.target.closest('[data-hc]'); if (t) { e.preventDefault(); open(); } });
addEventListener('hashchange', () => { if (location.hash === '#' + HASH) open(); else close(true); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });

function render() {
  ({start: renderStart, quiz: renderQuiz, results: renderResults})[S.view === 'scan' ? 'quiz' : S.view]();
  box.scrollTo({top: 0});
}

/* ---------- start ---------- */
function renderStart() {
  const opt = (list, cur) => list.map(x => `<option value="${esc(x)}"${x === cur ? ' selected' : ''}>${x || 'Choose…'}</option>`).join('');
  V.innerHTML = `<div class="hc-view hc-start"><div>
    <h1>Your Cyber Risk Action Centre</h1>
    <p class="lead">Answer ${Q.questions.length} quick questions about how your business works today. You get a risk score, your five most important weaknesses, a prioritised action plan and the DNA Cyber services that fit, with a free review of your results if you want one.</p>
    <div class="hc-covers">${Q.areas.map(a => `<span>${esc(a.name)}</span>`).join('')}</div>
    <form class="hc-form" id="hcForm" novalidate>
      <label class="full" for="hcName">Business name <small>Optional. Only appears on your own screen and PDF.</small>
        <input id="hcName" autocomplete="off" spellcheck="false" value="${esc(NAME)}"></label>
      <label for="hcTeam">Team size<select id="hcTeam">${opt(['', 'Just me', '2 to 4', '5 to 19', '20 to 49', '50 to 199', '200 or more'], TEAM)}</select></label>
      <label for="hcInd">Industry<select id="hcInd">${opt(['', 'Accounting or finance', 'Allied health or medical', 'Construction or trades', 'Legal or conveyancing', 'Real estate', 'Retail or eCommerce', 'Professional services', 'Hospitality', 'Other'], IND)}</select></label>
      <label for="hcPlat">Email and files in<select id="hcPlat">${opt(['', 'Microsoft 365', 'Google Workspace', 'Both', 'Something else or not sure'], PLAT)}</select></label>
      <label for="hcIns">Cyber insurance<select id="hcIns">${opt(['', 'Yes, we have a policy', 'No', 'Not sure'], INS)}</select></label>
      <p class="hc-priv">${LOCK}<span>Private by design: everything runs in your browser. Your business name and answers are not sent to DNA or saved anywhere. Only if you choose to send your results for a review do you share a summary.</span></p>
      <div class="hc-act"><button class="btn pri" type="submit">Start the health check</button><span class="hc-note">About 6 minutes</span></div>
    </form></div>
    <div class="hc-radar" aria-hidden="true">
      <span class="hc-blip" style="left:8%;top:22%;--c:var(--green)"><i></i>MFA</span>
      <span class="hc-blip" style="right:7%;top:30%;--c:#f0a92e"><i></i>Backups</span>
      <span class="hc-blip" style="left:10%;bottom:24%;--c:var(--red)"><i></i>Payments</span>
      <span class="hc-blip" style="right:10%;bottom:16%;--c:var(--green)"><i></i>Updates</span>
      <div class="hc-shield">${SHIELD}</div></div></div>`;
  $('hcForm').addEventListener('submit', e => {
    e.preventDefault();
    NAME = $('hcName').value.trim().slice(0, 120); TEAM = $('hcTeam').value; IND = $('hcInd').value; PLAT = $('hcPlat').value; INS = $('hcIns').value;
    S.view = 'quiz'; S.area = 0; render();
  });
}

/* ---------- questions ---------- */
function renderQuiz() {
  const A = Q.areas, a = A[S.area], qs = Q.questions.filter(q => q.area === a.id), n = Object.keys(S.answers).length, T = Q.questions.length;
  V.innerHTML = `<div class="hc-view">
   <div class="hc-qhead"><div><h2>${esc(a.name)}</h2><p>${esc(a.desc)}</p></div><span class="hc-note" id="hcCount">${n} of ${T} answered</span></div>
   <div class="hc-steps" role="tablist">${A.map((x, i) => { const d = Q.questions.filter(q => q.area === x.id).every(q => q.id in S.answers);
     return `<button type="button" role="tab" data-area="${i}" aria-selected="${i === S.area}" class="${i === S.area ? 'on' : ''} ${d ? 'done' : ''}"><b>${i + 1}</b>${esc(x.name)}</button>`; }).join('')}</div>
   <div class="hc-prog"><i id="hcProg" style="width:${n / T * 100}%"></i></div>
   <div class="hc-qs">${qs.map((q, k) => `<div class="hc-q ${q.id in S.answers ? 'ans' : ''}" style="--i:${k}">
     <h3>${esc(q.text)}${q.critical ? '<span class="crit">Critical control</span>' : ''}</h3>${q.help ? `<p class="help">${esc(q.help)}</p>` : ''}
     <div class="hc-opts" role="radiogroup" aria-label="${esc(q.text)}">${q.options.map((o, i) => `<button type="button" role="radio" data-q="${q.id}" data-o="${i}" aria-checked="${S.answers[q.id] === i}">${esc(o[0])}</button>`).join('')}</div></div>`).join('')}</div>
   <div class="hc-nav"><button class="btn" type="button" id="hcBack">${S.area ? 'Previous area' : 'Back'}</button>
   <span id="hcHint">Skip anything you don’t want to answer; it isn’t scored.</span>
   <button class="btn pri" type="button" id="hcNext">${S.area < A.length - 1 ? 'Next: ' + esc(A[S.area + 1].name) : 'See my results'}</button></div></div>`;
}

V.addEventListener('click', e => {
  const o = e.target.closest('[data-q]');
  if (o) {
    S.answers[o.dataset.q] = +o.dataset.o;
    const q = o.closest('.hc-q'); q.classList.add('ans');
    q.querySelectorAll('[role=radio]').forEach(b => b.setAttribute('aria-checked', String(b === o)));
    const n = Object.keys(S.answers).length; $('hcProg').style.width = (n / Q.questions.length * 100) + '%'; $('hcCount').textContent = `${n} of ${Q.questions.length} answered`;
    const nx = q.nextElementSibling; if (nx && !nx.classList.contains('ans') && innerWidth < 860) nx.scrollIntoView({behavior: 'smooth', block: 'center'});
    return;
  }
  const t = e.target.closest('[data-area]'); if (t) { S.area = +t.dataset.area; render(); return; }
  if (e.target.closest('#hcBack')) { if (S.area) S.area--; else S.view = 'start'; render(); return; }
  if (e.target.closest('#hcNext')) { if (S.area < Q.areas.length - 1) { S.area++; render(); } else analyse(); return; }
  if (e.target.closest('#hcEdit')) { S.view = 'quiz'; S.area = 0; render(); return; }
  if (e.target.closest('#hcAgain')) { S = {view: 'start', area: 0, answers: {}}; NAME = TEAM = IND = PLAT = INS = ''; R = null; render(); return; }
  if (e.target.closest('#hcPdf')) { downloadPdf(); return; }
  const rq = e.target.closest('[data-rq]'); if (rq) { e.preventDefault(); const t = rq.dataset.rq, pkg = rq.dataset.pkg || ''; close(true); window.DNA_V2?.request({topic: t, pkg, results: true}); return; }
  if (e.target.closest('a[href^="#"]')) close(true);
});

/* ---------- analysing: the DNA Cyber analyst bot ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
const AICON = {
  identity: '<path d="M14.5 9.5a4.5 4.5 0 1 1-1.3-3.2"/><path d="M13 11l7 7M17 15l2-2M19 17l2-2"/>',
  payments: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
  devices: '<rect x="3" y="4.5" width="14" height="10" rx="1.5"/><path d="M1.5 18h17"/><rect x="18.5" y="8" width="4" height="10" rx="1"/>',
  backups: '<ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5v6c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-6M4 11.5v6c0 1.5 3.6 2.8 8 2.8s8-1.3 8-2.8v-6"/>',
  network: '<path d="M2 9a15 15 0 0 1 20 0M5.2 12.6a10.5 10.5 0 0 1 13.6 0M8.6 16.1a5.5 5.5 0 0 1 6.8 0"/><circle cx="12" cy="19.2" r="1"/>',
  readiness: '<path d="M12 3 4.5 6v5.5c0 4.8 3.2 8 7.5 9.5 4.3-1.5 7.5-4.7 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>'
};
const SAY = {
  identity: 'Checking who can log in, and how',
  payments: 'Following how money leaves the business',
  devices: 'Inspecting laptops, phones and updates',
  backups: 'Testing whether you could recover from ransomware',
  network: 'Probing the router, Wi-Fi and remote access',
  readiness: 'Reviewing your plan for a bad day'
};
const POS = [[15, 20], [15, 47], [15, 74], [85, 20], [85, 47], [85, 74]];
const BOT = `<svg class="body" viewBox="0 0 220 240" aria-hidden="true">
  <defs><linearGradient id="hcBotG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a4fb4"/><stop offset="1" stop-color="#071b44"/></linearGradient>
  <linearGradient id="hcBotE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22b25a"/><stop offset="1" stop-color="#4fc3f7"/></linearGradient></defs>
  <line x1="110" y1="34" x2="110" y2="12" stroke="#4fc3f7" stroke-width="3" stroke-linecap="round"/>
  <circle class="ant" cx="110" cy="10" r="7" fill="#22b25a"/>
  <rect x="18" y="86" width="16" height="44" rx="6" fill="#0b2a6f" stroke="#4fc3f7" stroke-opacity=".5"/>
  <rect x="186" y="86" width="16" height="44" rx="6" fill="#0b2a6f" stroke="#4fc3f7" stroke-opacity=".5"/>
  <path d="M110 34C150 34 178 44 184 62V122C184 172 150 202 110 218C70 202 36 172 36 122V62C42 44 70 34 110 34Z" fill="url(#hcBotG)" stroke="#4fc3f7" stroke-width="2.5"/>
  <path d="M110 46C142 46 164 54 170 68V80H50V68C56 54 78 46 110 46Z" fill="#ffffff" fill-opacity=".06"/>
  <rect x="54" y="82" width="112" height="46" rx="23" fill="#020814" stroke="#4fc3f7" stroke-opacity=".55" stroke-width="1.5"/>
  <g class="eye"><circle cx="110" cy="105" r="18" fill="#4fc3f7" fill-opacity=".14"/><circle cx="110" cy="105" r="11" fill="url(#hcBotE)"/><circle cx="106" cy="101" r="3.5" fill="#fff" fill-opacity=".85"/></g>
  <g class="grill" fill="#4fc3f7" fill-opacity=".8"><rect x="88" y="146" width="44" height="5" rx="2.5"/><rect x="94" y="156" width="32" height="5" rx="2.5"/><rect x="100" y="166" width="20" height="5" rx="2.5"/></g>
  <text x="110" y="198" text-anchor="middle" font-family="Poppins,Inter,sans-serif" font-weight="700" font-size="14" fill="#ffffff" fill-opacity=".9" letter-spacing="2">DNA</text>
</svg>`;
const ringHtml = (id, letter, gc) => { const C = 2 * Math.PI * 88; return `<div class="hc-ring" style="--gc:${gc}"><svg viewBox="0 0 200 200"><circle class="bg" cx="100" cy="100" r="88"/><circle class="fg" id="${id}" cx="100" cy="100" r="88" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><div class="in"><b id="${id}L">${letter}</b><span id="${id}N">0 / 100</span></div></div>`; };

async function analyse() {
  if (!Object.keys(S.answers).length) { const h = $('hcHint'); h.textContent = 'Answer at least one question to get a result.'; h.style.color = '#ffb4b4'; return; }
  S.view = 'scan';
  R = score(S.answers);
  REF = 'HC-' + Array.from(crypto.getRandomValues(new Uint8Array(4)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let skip = false;
  const T = ms => skip ? Promise.resolve() : wait(reduce ? Math.min(ms, 80) : ms);
  const t0 = performance.now(), stamp = () => { const t = (performance.now() - t0) / 1000; return `00:${t < 10 ? '0' : ''}${t.toFixed(1)}`; };
  const areas = Q.areas.map(a => ({...a, ...R.areas.find(x => x.id === a.id), n: Q.questions.filter(q => q.area === a.id && q.id in S.answers).length, gaps: R.fixes.filter(f => Q.questions.find(q => q.id === f.id).area === a.id)}));
  const sts = s => s == null ? 'Not answered' : s >= 85 ? 'Strong' : s >= 50 ? 'Partial' : 'Weak';

  V.innerHTML = `<div class="hc-an">
    <div class="hc-an-head"><h2>Analysing ${esc(NAME || 'your business')}</h2><div class="hc-chips"><span id="anGaps">0 gaps</span><span id="anCrit">0 critical</span></div></div>
    <div class="hc-an-prog"><div class="t"><i id="anBar"></i></div><b id="anPct">0%</b><span id="anStep">Starting the DNA Cyber analyst</span></div>
    <div class="hc-stage" id="anStage">
      <svg class="hc-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${POS.map(([x, y]) => `<line x1="${x}" y1="${y}" x2="50" y2="47"/>`).join('')}${POS.map(([x, y], i) => `<line class="flow" id="anL${i}" x1="${x}" y1="${y}" x2="50" y2="47"/>`).join('')}</svg>
      <div class="hc-bot" id="anBot"><div class="halo"></div><div class="halo2"></div><div class="pulse"></div><div class="pulse p2"></div>
        <div class="hc-e8dots">${Q.essential_eight.map((c, i) => `<i id="anE${i}" style="--a:${i * 45 + 22.5}deg" title="${esc(c.name)}"></i>`).join('')}</div>${BOT}</div>
      <div class="hc-say" aria-live="polite"><b>DNA Cyber analyst</b><span id="anSay"></span></div>
      <div class="hc-mods">${areas.map((a, i) => `<div class="hc-mod" id="anM${i}" style="left:${POS[i][0]}%;top:${POS[i][1]}%"><span class="ic"><svg viewBox="0 0 24 24">${AICON[a.id]}</svg></span><h4>${esc(a.name)}</h4><p id="anP${i}">Waiting</p><div class="mb"><i id="anB${i}"></i></div><span class="sc" id="anS${i}"></span></div>`).join('')}</div>
      <div class="hc-final" id="anFinal">${ringHtml('anRing', '', GC[R.grade])}<h3 id="anFT">Building your report card</h3><p id="anFS">Ranking ${R.fixes.length} fixes by risk removed</p></div>
      <button class="btn hc-skip" type="button" id="anSkip">Skip to results</button>
    </div>
    <div class="hc-log" id="anLog" aria-hidden="true"></div></div>`;
  box.scrollTo({top: 0});
  $('anSkip').addEventListener('click', () => { skip = true; });

  const bot = $('anBot'), logEl = $('anLog'), sayEl = $('anSay');
  const log = (txt, cls) => { const d = document.createElement('div'); d.innerHTML = `<em>${stamp()}</em>${cls ? `<span class="${cls}">${esc(txt)}</span>` : esc(txt)}`; logEl.appendChild(d); while (logEl.children.length > 14) logEl.firstChild.remove(); };
  const say = async txt => { bot.classList.add('talk'); if (skip || reduce) sayEl.textContent = txt; else { sayEl.textContent = ''; for (let i = 1; i <= txt.length && !skip; i++) { sayEl.textContent = txt.slice(0, i); await wait(11); } sayEl.textContent = txt; } bot.classList.remove('talk'); };
  const progress = (k, label) => { const p = Math.round(k / 8 * 100); $('anBar').style.width = p + '%'; $('anPct').textContent = p + '%'; if (label) $('anStep').textContent = label; };
  const count = (el, to, ms, fmt) => new Promise(res => { if (skip || reduce || to == null) { el.textContent = fmt(to); return res(); } const s0 = performance.now();
    const f = now => { const k = Math.min(1, (now - s0) / ms), v = to * (1 - Math.pow(1 - k, 3)); el.textContent = fmt(v); if (k < 1 && !skip) requestAnimationFrame(f); else { el.textContent = fmt(to); res(); } }; requestAnimationFrame(f); });
  let gaps = 0, crit = 0;

  // 1. power up
  await T(120); bot.classList.add('live');
  log('DNA Cyber analyst online', 'g');
  log(`Loaded ${R.answered} of ${R.total} answers · scoring stays on this device`);
  await say('Hello. I’m analysing your answers now.');
  await T(250);

  // 2. the six areas
  for (let i = 0; i < areas.length; i++) {
    const a = areas[i], m = $('anM' + i), line = $('anL' + i), c = col(a.score);
    progress(i, `Analysing ${i + 1} of ${areas.length}: ${a.name}`);
    m.classList.add('run'); line.style.setProperty('--c', '#4fc3f7'); line.classList.add('on');
    $('anP' + i).textContent = 'Analysing…';
    log(`Scanning ${a.name.toLowerCase()} · ${a.n} control${a.n === 1 ? '' : 's'}`);
    say(SAY[a.id] + '…');
    $('anB' + i).style.width = '100%'; $('anB' + i).style.background = '#4fc3f7';
    await T(380);
    for (const f of a.gaps.slice(0, 2)) { log(`${f.critical ? 'Critical gap' : 'Gap'}: ${f.title}`, f.critical ? 'r' : 'a'); await T(90); }
    if (!a.gaps.length && a.n) log(`${a.name}: no gaps found`, 'g');
    gaps += a.gaps.length; crit += a.gaps.filter(f => f.critical).length;
    $('anGaps').textContent = `${gaps} gap${gaps === 1 ? '' : 's'}`; $('anCrit').textContent = `${crit} critical`; $('anCrit').classList.toggle('red', crit > 0);
    m.style.setProperty('--c', c); line.style.setProperty('--c', c);
    m.classList.remove('run'); m.classList.add('done'); line.classList.remove('on'); line.classList.add('done');
    $('anB' + i).style.background = c; $('anB' + i).style.width = (a.score ?? 0) + '%';
    $('anP' + i).textContent = sts(a.score);
    await count($('anS' + i), a.score == null ? null : Math.round(a.score), 420, v => v == null ? '–' : String(Math.round(v)));
    log(`${a.name} score ${a.score == null ? 'not answered' : Math.round(a.score)}`, a.score == null ? '' : a.score >= 70 ? 'g' : a.score >= 50 ? 'a' : 'r');
    await T(110);
  }

  // 3. Essential Eight ring
  progress(6, 'Cross-checking against the Essential Eight');
  const sp2 = say('Cross-checking against the Essential Eight…');
  const EC = {Strong: '#22b25a', Partial: '#f0a92e', Weak: '#ff6b6b'};
  for (let i = 0; i < R.e8.length; i++) { const e = $('anE' + i), st = R.e8[i].status; if (st) { e.style.setProperty('--c', EC[st]); e.classList.add('on'); } await T(90); }
  const cnt = k => R.e8.filter(e => e.status === k).length;
  log(`Essential Eight: ${cnt('Strong')} strong · ${cnt('Partial')} partial · ${cnt('Weak')} weak`, cnt('Weak') ? 'a' : 'g');
  await sp2; await T(200);

  // 4. report card
  progress(7, 'Building your report card');
  $('anStage').classList.add('gather');
  log(`Ranking ${R.fixes.length} fixes by risk removed`);
  const fin = $('anFinal'); fin.classList.add('show');
  const sp3 = say('Building your report card…');
  await T(350);
  const C = 2 * Math.PI * 88, ring = $('anRing');
  ring.style.transition = skip || reduce ? 'none' : 'stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)';
  ring.style.strokeDashoffset = String(C * (1 - R.overall / 100));
  await count($('anRingN'), R.overall, 1100, v => `${Math.round(v)} / 100`);
  $('anRingL').textContent = R.grade;
  $('anFT').textContent = R.band; $('anFS').textContent = 'Report card ready';
  progress(8, 'Done');
  log(`Grade ${R.grade} · ${Math.round(R.overall)}/100 · ${R.band}`, 'AB'.includes(R.grade) ? 'g' : R.grade === 'C' ? 'a' : 'r');
  await sp3; await T(1100);
  if (S.view !== 'scan') return;
  S.view = 'results'; render();
}

/* ---------- Cyber Risk Action Centre (results) ---------- */
const GC = {A: '#22c55e', B: '#7ad35a', C: '#f0a92e', D: '#ff8a4c', F: '#ff6b6b'};
const col = s => s == null ? 'rgba(255,255,255,.2)' : s >= 70 ? '#22b25a' : s >= 50 ? '#f0a92e' : '#ff6b6b';
const SEV = f => f.critical ? 'Critical' : f.impact >= 1.2 ? 'High' : 'Medium';
const SEVC = {Critical: '#ff6b6b', High: '#f0a92e', Medium: '#4fc3f7'};
const AREA_RISK = {identity: 'Account security', payments: 'Email security', devices: 'Endpoint protection', backups: 'Backup and recovery', network: 'Network security', readiness: 'Incident readiness'};
const AREA_SVC = {identity: 'Email Security', payments: 'Email Security', devices: 'Endpoint Security', backups: 'Small Business Protection', network: 'Cyber Security Audit', readiness: 'Incident Response'};
const areaOf = f => (Q.questions.find(q => q.id === f.id) || {}).area;
function biggest() { return R.areas.filter(a => a.score != null && a.score < 85).sort((a, b) => a.score - b.score).slice(0, 2); }
function plan() {
  const f = R.fixes, week = f.filter(x => x.critical).slice(0, 4);
  const month = f.filter(x => !week.includes(x) && x.effort === 'Quick win').slice(0, 5);
  const quarter = f.filter(x => !week.includes(x) && !month.includes(x)).slice(0, 5);
  if (/^(No|Not sure)/.test(INS)) quarter.push({title: 'Look at cyber insurance and what insurers will ask you', guide: 'insurer-questions', effort: 'Project', extra: true});
  return [['This week', 'Critical gaps: the most common ways money is lost', week], ['This month', 'Quick wins that take under an hour each', month], ['This quarter', 'Projects that need a little planning', quarter]];
}
function recommend() {
  const big = /^(20|50|200)/.test(TEAM), reg = /Accounting|medical|Legal|Real estate/i.test(IND), crit = R.fixes.some(f => f.critical);
  let a, b;
  if ('AB'.includes(R.grade) && !crit) { a = 'review'; b = 'managed'; }
  else if ('DF'.includes(R.grade) && (big || reg)) { a = 'resilience'; b = 'managed'; }
  else if ('DF'.includes(R.grade) || crit) { a = 'protection'; b = 'managed'; }
  else { a = 'protection'; b = 'review'; }
  return [PK.find(p => p.id === a), PK.find(p => p.id === b)].filter(Boolean);
}
/* A short summary the owner may choose to send with a review request. No business name, no raw answers. */
function summary() {
  if (!R) return '';
  const top = R.fixes.slice(0, 5).map((f, i) => `${i + 1}. ${f.title} (${SEV(f)})`).join('\n');
  const prof = [TEAM && 'Team: ' + TEAM, IND && 'Industry: ' + IND, PLAT && 'Email: ' + PLAT, INS && 'Insurance: ' + INS].filter(Boolean).join(' · ');
  return `Health check result: grade ${R.grade}, ${Math.round(R.overall)}/100 (${R.band}), ${R.answered} of ${R.total} questions answered.\nTop priorities:\n${top || 'None found'}${prof ? '\n' + prof : ''}`;
}
function renderResults() {
  if (!R) { S.view = 'quiz'; return renderQuiz(); }
  const C = 2 * Math.PI * 88, top = R.fixes.slice(0, 5), big = biggest(), recs = recommend();
  const n = {Critical: 0, High: 0, Medium: 0}; R.fixes.forEach(f => n[SEV(f)]++);
  const headline = big.length ? `Your biggest risks are ${big.map(a => AREA_RISK[a.id]).join(' and ')}` : 'A strong result across every area';
  const svcFor = f => f.service || AREA_SVC[areaOf(f)] || 'Cyber Security Audit';
  V.innerHTML = `<div class="hc-view ac">
  <p class="ac-kicker">Cyber Risk Action Centre${NAME ? ' · ' + esc(NAME) : ''}</p>
  <h2 class="ac-h">${esc(headline)}</h2>
  <div class="ac-row1">
    <section class="ac-card ac-score" style="--gc:${GC[R.grade]}">
      <h3>Overall risk score</h3>
      <div class="hc-ring"><svg viewBox="0 0 200 200"><circle class="bg" cx="100" cy="100" r="88"/><circle class="fg" id="hcRing" cx="100" cy="100" r="88" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><div class="in"><b>${Math.round(R.overall)}</b><span>out of 100</span></div></div>
      <p class="ac-band"><span class="ac-grade">${R.grade}</span>${esc(R.band)}</p>
      ${R.capped ? '<p class="hc-warn">Grade capped at C because a critical control is missing.</p>' : ''}
    </section>
    <section class="ac-card ac-issues">
      <h3>Issues found</h3>
      <div class="ac-counts">${['Critical', 'High', 'Medium'].map(k => `<div style="--c:${SEVC[k]}"><b>${n[k]}</b><span>${k}</span></div>`).join('')}</div>
      <h3 style="margin-top:20px">Score by area</h3>
      ${R.areas.map(a => `<div class="hc-arow"><span>${esc(a.name)}</span><b>${a.score == null ? '–' : Math.round(a.score)}</b><div class="t"><i data-w="${a.score ?? 0}" style="--c:${col(a.score)}"></i></div></div>`).join('')}
    </section>
    <section class="ac-card ac-next">
      <h3>Your next step</h3>
      <p class="ac-big">Get a free 15-minute review of your results</p>
      <p class="ac-mute">A DNA Cyber specialist talks you through your top priorities and what to fix first. No obligation.</p>
      <div class="ac-btns">
        <button class="btn pri" type="button" data-rq="review">Request my free review</button>
        <button class="btn" type="button" data-rq="call">Book a 20-minute security call</button>
        <button class="btn" type="button" data-rq="send">Email me my report and action plan</button>
        <button class="btn" type="button" id="hcPdf">Download PDF report</button>
      </div>
      <p class="hc-msg" id="hcMsg" role="status"></p>
    </section>
  </div>

  <section class="ac-card" style="margin-top:18px"><h3>Your top ${top.length || ''} priorities</h3>
    ${top.length ? `<div class="ac-top">${top.map((f, i) => `<div class="ac-pri" style="--c:${SEVC[SEV(f)]}">
      <span class="n">${i + 1}</span>
      <div class="t"><h4>${esc(f.title)}</h4><p>${esc(f.detail)}</p><p class="you">You said: ${esc(f.answer)}</p></div>
      <span class="sev">${SEV(f)}</span>
      <div class="acts">${f.guide ? `<a class="btn" href="#${esc(f.guide)}">Fix it myself</a>` : ''}<button class="btn" type="button" data-rq="diy" data-pkg="${esc(svcFor(f))}">Do it for me</button></div>
    </div>`).join('')}</div>` : '<p class="ac-mute">No gaps found in your answers. Review these controls once a year.</p>'}
  </section>

  <div class="ac-row2">
    <section class="ac-card"><h3>Your action plan</h3>
      ${plan().map(([h, d, list]) => `<div class="ac-step"><div class="ac-when"><b>${h}</b><span>${d}</span></div>
        ${list.length ? `<ul>${list.map(f => `<li>${esc(f.title)}${f.guide ? ` <a href="#${esc(f.guide)}">Guide</a>` : ''}</li>`).join('')}</ul>` : '<p class="ac-mute">Nothing here. Well done.</p>'}</div>`).join('')}
    </section>
    <section class="ac-card"><h3>Essential Eight, indicative</h3><div class="hc-e8">${R.e8.map(c => `<div><span>${esc(c.name)}</span><span class="hc-pill hc-s-${c.status || 'none'}">${esc(c.status || 'Not assessed')}</span></div>`).join('')}</div>
      <p class="hc-note" style="margin-top:10px">Based on your answers only; not a formal maturity assessment.</p></section>
  </div>

  ${recs.length ? `<section class="ac-card" style="margin-top:18px"><h3>Recommended for you</h3><div class="ac-recs">${recs.map((p, i) => `<div class="ac-rec" style="--c:${p.accent}">
    <small>${i ? 'Also worth a look' : 'Best fit for your result'} · ${esc(p.kind)}</small><h4>${esc(p.name)}</h4><p>${esc(p.suits)}</p>
    <ul>${p.items.slice(0, 4).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <button class="btn ${i ? '' : 'pri'}" type="button" data-rq="package" data-pkg="${esc(p.name)}">Ask about ${esc(p.name)}</button></div>`).join('')}</div>
    <p class="hc-note" style="margin-top:12px">Scope is indicative. Pricing is by quotation after a short chat.</p></section>` : ''}

  <div class="ac-foot"><button class="btn" type="button" id="hcEdit">Change answers</button><button class="btn" type="button" id="hcAgain">Start again</button><span>Questions? Call <a href="tel:${esc(CFG.tel)}">${esc(CFG.phone)}</a></span></div>
  <p class="hc-disc">This self-assessment tool is based on your responses. It is general information, not a formal audit or a guarantee of security. The information you enter is not designed to leave your browser unless you choose to send it to DNA Cyber.</p></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => { const fg = $('hcRing'); if (fg) fg.style.strokeDashoffset = String(C * (1 - R.overall / 100)); V.querySelectorAll('.hc-arow .t i').forEach(i => i.style.width = i.dataset.w + '%'); }));
}

/* ---------- PDF (made in the browser with jsPDF) ---------- */
let LOGO = null;
async function logo() {
  if (LOGO) return LOGO;
  const b = await (await fetch('../logo.png')).blob();
  LOGO = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  return LOGO;
}
/* Standard PDF fonts cover Western European text only: swap typographic marks and drop anything else. */
const pt = s => String(s ?? '').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/\u2022/g, '-').replace(/\u2192/g, '->').replace(/[^\x20-\x7E\xA0-\xFF]/g, '');
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function buildPdf(img) {
  const {jsPDF} = window.jspdf, d = new jsPDF({unit: 'mm', format: 'a4'}), W = 210, M = 16, CW = W - 2 * M;
  const NAVY = '#061a3a', INK = '#1b2433', MUTE = '#5d6b82', LINE = '#dfe5ee', SOFT = '#f4f7fb', RED = '#c5221f', BLUE = '#1f8fc9';
  const GCOL = {A: '#188038', B: '#3c8d2f', C: '#b06000', D: '#d4570f', F: '#c5221f'};
  const fill = c => d.setFillColor(...hex(c)), ink = c => d.setTextColor(...hex(c)), font = (s, w) => { d.setFont('helvetica', w || 'normal'); d.setFontSize(s); };
  const date = new Date().toLocaleDateString('en-AU', {day: 'numeric', month: 'long', year: 'numeric'});
  let y = 0;
  const ensure = h => { if (y + h > 278) { d.addPage(); y = 20; } };
  const wrap = (t, w) => d.splitTextToSize(pt(t), w);

  // Header band
  fill(NAVY); d.rect(0, 0, W, 46, 'F'); fill('#0b2a6f'); d.rect(0, 44, W, 2, 'F');
  if (img) d.addImage(img, 'PNG', M, 7, 58, 14);
  ink('#ffffff'); font(18, 'bold'); d.text('Cyber Risk Action Centre report', M, 33);
  ink('#cfe0ff'); font(9.5); d.text(pt([NAME || null, date, 'Ref ' + REF].filter(Boolean).join('   |   ')), M, 40);
  y = 56;

  // Grade block
  fill(GCOL[R.grade]); d.roundedRect(M, y, 40, 34, 3, 3, 'F');
  ink('#ffffff'); font(40, 'bold'); d.text(R.grade, M + 20, y + 20, {align: 'center'}); font(9.5, 'bold'); d.text(R.band, M + 20, y + 29, {align: 'center'});
  let x = M + 48, ty = y + 7;
  ink(INK); font(14, 'bold'); d.text(`Overall score ${Math.round(R.overall)} out of 100`, x, ty); ty += 6;
  ink(MUTE); font(9); d.text(`${R.answered} of ${R.total} questions answered${IND ? '   |   ' + pt(IND) : ''}${TEAM ? '   |   ' + pt(TEAM) + ' staff' : ''}${PLAT ? '   |   ' + pt(PLAT) : ''}`, x, ty); ty += 6;
  ink(INK); font(9.5);
  const crit = R.fixes.filter(f => f.critical);
  if (R.capped) { const l = wrap('Grade capped at C: at least one critical control is missing. Fixing it is the first priority.', CW - 48); d.text(l, x, ty); ty += l.length * 4.4 + 1; }
  if (crit.length) { font(9.5, 'bold'); d.text('Critical gaps:', x, ty); font(9.5); const l = wrap(crit.map(f => f.title).join('; '), CW - 48 - 24); d.text(l, x + 24, ty); ty += l.length * 4.4 + 1; }
  if (R.unsure) { ink(MUTE); font(8.5); const l = wrap(`${R.unsure} answer(s) were "Not sure" and scored as missing. DNA can confirm them for you.`, CW - 48); d.text(l, x, ty); ty += l.length * 4; }
  y = Math.max(y + 34, ty) + 10;

  // Areas
  ink(INK); font(13, 'bold'); d.text('Score by area', M, y); y += 7;
  for (const a of R.areas) {
    font(10, 'bold'); ink(INK); d.text(pt(a.name), M, y + 3);
    fill(LINE); d.roundedRect(M + 62, y, 96, 3.6, 1.8, 1.8, 'F');
    if (a.score != null) { fill(a.score >= 70 ? '#19a34a' : a.score >= 50 ? '#e09b1a' : RED); d.roundedRect(M + 62, y, Math.max(2, 96 * a.score / 100), 3.6, 1.8, 1.8, 'F'); }
    d.text(a.score == null ? '-' : String(Math.round(a.score)), M + CW, y + 3, {align: 'right'});
    d.setDrawColor(...hex(LINE)); d.line(M, y + 6.5, M + CW, y + 6.5); y += 10;
  }
  y += 4;

  // Essential Eight
  ensure(70); ink(INK); font(13, 'bold'); d.text('Essential Eight, indicative', M, y); y += 5;
  ink(MUTE); font(8.5); d.text('Based on your answers only. This is not a formal maturity assessment.', M, y); y += 5;
  const SC = {Strong: '#188038', Partial: '#b06000', Weak: RED};
  R.e8.forEach((c, i) => {
    const cx = M + (i % 2) * (CW / 2 + 2), cy = y + Math.floor(i / 2) * 9, w = CW / 2 - 2;
    fill(SOFT); d.roundedRect(cx, cy, w, 7.4, 1.5, 1.5, 'F');
    ink(INK); font(9.5); d.text(pt(c.name), cx + 3, cy + 4.9);
    ink(SC[c.status] || MUTE); font(9.5, 'bold'); d.text(c.status || 'Not assessed', cx + w - 3, cy + 4.9, {align: 'right'});
  });
  y += 4 * 9 + 6;

  // Fixes
  d.addPage(); y = 20;
  ink(INK); font(18, 'bold'); d.text('Your priority fixes', M, y); y += 6;
  ink(MUTE); font(9); d.text('Ordered by how much risk each one removes. Quick wins take under an hour; projects need planning.', M, y); y += 8;
  const top = R.fixes.slice(0, 8), rest = R.fixes.slice(8);
  top.forEach((f, i) => {
    const title = wrap(`${i + 1}. ${f.title}`, CW - 40), det = wrap(f.detail, CW - 12);
    const meta = [f.critical ? 'CRITICAL' : null, f.effort, f.service ? 'DNA Cyber can help: ' + f.service : null, 'Your answer: ' + f.answer].filter(Boolean).join('   |   ');
    const h = 6 + title.length * 5 + det.length * 4.3 + 5 + (f.guide ? 5 : 0) + 3;
    ensure(h);
    fill(SOFT); d.rect(M, y, CW, h, 'F'); fill(f.critical ? RED : BLUE); d.rect(M, y, 1.4, h, 'F');
    let yy = y + 6; ink(INK); font(11, 'bold'); d.text(title, M + 6, yy); yy += title.length * 5;
    font(9.5); d.text(det, M + 6, yy); yy += det.length * 4.3 + 1;
    ink(f.critical ? RED : MUTE); font(8.2, f.critical ? 'bold' : 'normal'); d.text(pt(meta), M + 6, yy); yy += 5;
    if (f.guide) { const u = PORTAL_URL + '#' + f.guide; ink('#1f6fd0'); font(8.2); d.textWithLink('Step-by-step guide: ' + u, M + 6, yy, {url: u}); }
    y += h + 4;
  });
  if (!top.length) { ink(INK); font(10); d.text('No gaps found in your answers. Keep reviewing these controls every year.', M, y); y += 10; }
  if (rest.length) {
    ensure(14); ink(INK); font(12, 'bold'); d.text('Also worth doing', M, y); y += 6;
    for (const f of rest) { const l = wrap('- ' + f.title + ' (' + f.effort + ')', CW); ensure(l.length * 4.6 + 1); font(9.5); ink(INK); d.text(l, M, y); y += l.length * 4.6 + 1; }
    y += 4;
  }

  // Action plan and recommendation
  ensure(30); ink(INK); font(13, 'bold'); d.text('Your action plan', M, y); y += 7;
  for (const [h, dsc, list] of plan()) {
    if (!list.length) continue;
    ensure(12); font(10.5, 'bold'); ink(INK); d.text(h, M, y); font(8.5); ink(MUTE); d.text(pt(dsc), M + 30, y); y += 5.5;
    for (const f of list) { const l = wrap('- ' + f.title, CW - 6); ensure(l.length * 4.6 + 1); font(9.5); ink(INK); d.text(l, M + 4, y); y += l.length * 4.6 + 1; }
    y += 3;
  }
  const recs = recommend();
  if (recs[0]) { ensure(26); y += 2; ink(INK); font(12, 'bold'); d.text('Recommended for you: ' + pt(recs[0].name), M, y); y += 5.5;
    font(9.5); ink(MUTE); const l = wrap(recs[0].suits + ' Includes: ' + recs[0].items.join('; ') + '.', CW); d.text(l, M, y); y += l.length * 4.4 + 4; }

  // Close
  ensure(40);
  fill(NAVY); d.roundedRect(M, y, CW, 22, 3, 3, 'F');
  ink('#ffffff'); font(11, 'bold'); d.text('Free 15-minute review of your results', M + 6, y + 8);
  ink('#cfe0ff'); font(9.5); d.text(wrap('A DNA Cyber specialist will talk you through your priorities and what to fix first. Call 02 9064 4400 or request a call at dnacyber.com.au.', CW - 12), M + 6, y + 14);
  y += 28;
  ink(MUTE); font(8); d.text(wrap('This self-assessment tool is based on your responses. It is general information, not a formal audit or a guarantee of security. The information you enter is not designed to leave your browser.', CW), M, y);

  // Footers
  const n = d.internal.getNumberOfPages();
  for (let i = 1; i <= n; i++) {
    d.setPage(i); d.setDrawColor(...hex(LINE)); d.line(M, 284, W - M, 284);
    ink(MUTE); font(7.5); d.text('DNA Cyber, the cybersecurity division of DNA Chartered Accountants  |  02 9064 4400  |  dnacyber.com.au', M, 289);
    d.text(`Page ${i} of ${n}`, W - M, 289, {align: 'right'});
  }
  d.setProperties({title: 'Cyber Health Check report', author: 'DNA Cyber', subject: 'Ref ' + REF});
  return d;
}

async function downloadPdf() {
  const msg = $('hcMsg'), btn = $('hcPdf'); msg.className = 'hc-msg'; msg.textContent = '';
  btn.disabled = true;
  try {
    if (!window.jspdf?.jsPDF) await new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = '../vendor/jspdf.umd.min.js'; sc.onload = ok; sc.onerror = () => no(new Error('the PDF maker didn’t load')); document.head.appendChild(sc); });
    let img = null; try { img = await logo(); } catch (e) {}
    const doc = buildPdf(img);
    const filename = `DNA-Cyber-Risk-Action-Centre-${new Date().toISOString().slice(0, 10)}.pdf`;
    const blob = doc.output('blob');
    if (DL) {
      try { await DL.save({filename, data: blob}); msg.textContent = 'Report saved.'; }
      catch (err) { const c = err?.code; msg.className = c === 'declined' ? 'hc-msg' : 'hc-msg err';
        msg.textContent = c === 'declined' ? 'Download cancelled.' : c === 'rate_limited' ? 'A save prompt is already open.' : c === 'host_unavailable' ? 'This app can’t save files. Open the page in a browser to download it.' : 'The download didn’t work here. Try again in a browser.'; }
    } else {
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      msg.textContent = 'Report downloaded.';
    }
  } catch (e) { msg.className = 'hc-msg err'; msg.textContent = 'Couldn’t create the PDF: ' + (e.message || e); }
  finally { btn.disabled = false; }
}

/* ---------- hooks for the portal page ---------- */
window.DNA_HC = {
  open,
  /* hot-reload snapshot: answers and position only, never the business name */
  snapshot: () => ({view: S.view === 'results' || S.view === 'scan' ? 'quiz' : S.view, area: S.area, answers: S.answers, open: !box.hidden}),
  restore: d => { if (!d || typeof d !== 'object') return; if (d.answers && typeof d.answers === 'object') S.answers = d.answers; if (d.view === 'quiz') { S.view = 'quiz'; S.area = d.area | 0; } if (d.open) open(); },
  _score: score,
  result: () => R ? {grade: R.grade, score: Math.round(R.overall), band: R.band, summary: summary()} : null,
  preset: ind => { if (ind) IND = ind; }
};
if (location.hash === '#' + HASH) open();
}
