// 통합 영어 — 홈·탭 전환·문법 화면 단어 설명 창·학습 시간 기록
// 두 앱과는 메시지(postMessage)로만 주고받아서 PC에서 파일로 열어도 동작해요.
"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DAY = 864e5;
const dkey = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const readLS = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };

// 문법 강의 영상용 구글 로그인에서 돌아온 경우: 주소 # 뒤의 토큰을 저장하고 문법 탭으로
(function () {
  const h = location.hash;
  if (!/[#&](access_token|error)=/.test(h)) return;
  const p = new URLSearchParams(h.slice(1));
  try {
    if (p.get("access_token")) localStorage.setItem("gdrive.token", JSON.stringify({ t: p.get("access_token"), exp: Date.now() + ((+p.get("expires_in") || 3600) - 60) * 1000 }));
    else { localStorage.setItem("gdrive.err", JSON.stringify(p.get("error"))); }
  } catch (e) {}
  history.replaceState(null, "", location.pathname + location.search + "#" + (p.get("state") || "grammar"));
})();

const KEY = "eng.shell.v1";
const ST = Object.assign({ days: {}, lookup: true, last: "home", hint: false }, readLS(KEY, {}));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} };

const F = { vocab: $("#f-vocab"), grammar: $("#f-grammar") };
const ready = { vocab: false, grammar: false };

/* ===== 두 앱과 메시지 주고받기 ===== */
let seq = 0;
const waits = {};
function call(app, cmd, ...args) {
  return new Promise((res, rej) => {
    const w = F[app].contentWindow;
    if (!w) return rej(new Error("no frame"));
    const id = ++seq;
    waits[id] = { res, rej };
    w.postMessage({ eng: 1, id, cmd, args }, "*");
    setTimeout(() => { if (waits[id]) { delete waits[id]; rej(new Error("timeout")); } }, 4000);
  });
}
const tryCall = (app, cmd, ...args) => call(app, cmd, ...args).catch(() => null);
addEventListener("message", ev => {
  const m = ev.data;
  if (!m || !m.eng) return;
  const from = ev.source === F.vocab.contentWindow ? "vocab" : ev.source === F.grammar.contentWindow ? "grammar" : null;
  if (!from) return;
  if (m.re) { const w = waits[m.re]; if (!w) return; delete waits[m.re]; m.error ? w.rej(new Error(m.error)) : w.res(m.result); return; }
  if (m.type === "ping") lastAct[from] = Date.now();
  else if (m.type === "ready") { ready[from] = true; if (cur === "home") setTimeout(renderHome, 300); }
  else if (m.type === "lookup" && from === "grammar") lookup({ raw: m.raw, ctx: m.ctx, rect: m.rect, from, spoken: true });
  else if (m.type === "scroll" && from === "grammar" && !isMobile()) closePop();
  else if (m.type === "esc") closePop();
});

let cur = "home";
function go(tab) {
  if (!["home", "vocab", "grammar"].includes(tab)) tab = "home";
  cur = tab;
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.go === tab));
  $("#home").classList.toggle("on", tab === "home");
  F.vocab.classList.toggle("on", tab === "vocab");
  F.grammar.classList.toggle("on", tab === "grammar");
  closePop();
  if (location.hash.slice(1) !== tab) history.replaceState(null, "", "#" + tab);
  ST.last = tab;
  if (tab === "grammar" && !ST.hint && ST.lookup) { ST.hint = true; setTimeout(() => toast("영어 문장 속 단어를 누르면 뜻이 나와요", 3500), 600); }
  save();
  if (tab === "home") renderHome();
  else try { F[tab].contentWindow.focus(); } catch (e) {}
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); });
addEventListener("hashchange", () => go(location.hash.slice(1)));

/* ===== 학습 시간 (두 앱에서 손을 움직이고 있을 때만 셉니다) ===== */
const lastAct = { vocab: 0, grammar: 0 };
const TICK = 15;
setInterval(() => {
  if (document.hidden || cur === "home") return;
  if (Date.now() - lastAct[cur] > 90e3) return;
  const d = ST.days[dkey()] = ST.days[dkey()] || { vocab: 0, grammar: 0 };
  d[cur] = (d[cur] || 0) + TICK;
  save(); renderChip();
}, TICK * 1000);
const mins = s => Math.round((s || 0) / 60);
function todaySec() { const d = ST.days[dkey()] || {}; return (d.vocab || 0) + (d.grammar || 0); }
function renderChip() { $("#todayChip b").textContent = mins(todaySec()) + "분"; }

function studiedDays() {
  const set = new Set();
  for (const [k, d] of Object.entries(ST.days)) if ((d.vocab || 0) + (d.grammar || 0) >= 60) set.add(k);
  const g = readLS("grammar-lab-int-v2", {});
  for (const [k, d] of Object.entries(g.days || {})) if (d && d.n) set.add(k);
  const srs = readLS("vocab.srs.v1", {});
  for (const x of Object.values(srs)) if (x && x.t) set.add(dkey(x.t));
  return set;
}
function streakOf(set) {
  let n = 0, t = Date.now();
  if (!set.has(dkey(t))) t -= DAY;
  while (set.has(dkey(t))) { n++; t -= DAY; }
  return n;
}

/* ===== 홈 ===== */
const LVKO = { ess: "기초", int: "중급", adv: "고급" };
let homeBusy = false;
async function renderHome() {
  if (cur !== "home" || homeBusy) return;
  homeBusy = true;
  try { $("#homeIn").innerHTML = await homeHtml(); } finally { homeBusy = false; }
}
async function homeHtml() {
  const now = new Date();
  const hour = now.getHours();
  const hi = hour < 5 ? "늦은 밤이에요" : hour < 11 ? "좋은 아침이에요" : hour < 17 ? "좋은 오후예요" : "좋은 저녁이에요";
  const days = studiedDays(), streak = streakOf(days);

  const [vs, gs, book] = await Promise.all([
    ready.vocab ? tryCall("vocab", "stats") : null,
    ready.grammar ? tryCall("grammar", "stats") : null,
    ready.vocab ? tryCall("vocab", "lastBook") : null
  ]);
  // 단어 (앱이 아직 안 열렸으면 저장된 기록으로)
  let V = vs;
  if (!V) {
    const wb = readLS("vocab.wordbook.v1", {}), srs = readLS("vocab.srs.v1", {});
    V = { wb: Object.keys(wb).length, due: Object.values(srs).filter(x => x.d <= Date.now()).length, cards: Object.keys(srs).length,
      recent: Object.values(wb).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 8).map(x => ({ w: x.w, ko: "" })) };
  }
  // 문법
  const Gs = gs, gl = readLS("grammar-lab-int-v2", {});
  const gToday = Gs ? Gs.today : ((gl.days || {})[dkey()] || { n: 0, ok: 0, xp: 0 });
  const gGoal = (Gs ? Gs.goal : gl.goal) || 20;
  const gDue = Gs ? Gs.due : Object.values(gl.srs || {}).filter(x => x.due <= new Date().setHours(23, 59, 59, 999)).length;
  const gLevel = Gs ? Gs.level : (LVKO[gl.level] || "중급");
  const goalPct = Math.min(100, Math.round((gToday.xp || 0) / gGoal * 100));

  // 7일 막대
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const t = Date.now() - i * DAY, k = dkey(t), d = ST.days[k] || {};
    week.push({ k, v: d.vocab || 0, g: d.grammar || 0, lbl: i === 0 ? "오늘" : "일월화수목금토"[new Date(t).getDay()], today: i === 0 });
  }
  const maxS = Math.max(600, ...week.map(x => x.v + x.g));
  const weekSec = week.reduce((s, x) => s + x.v + x.g, 0);

  return `
  <div class="hello">
    <div><h1>${hi} 👋</h1><p>${now.getMonth() + 1}월 ${now.getDate()}일 · 오늘 ${mins(todaySec())}분 공부했어요</p></div>
    <div class="muted small">🔥 연속 <b style="color:var(--ink)">${streak}일</b> · 이번 주 ${mins(weekSec)}분</div>
  </div>
  <div class="grid">
    <div class="card k-vocab">
      <h2>📖 단어 <span class="tag">영단어 아하!</span></h2>
      <div class="nums">
        <div class="num ${V.due ? "hot" : ""}"><b>${V.due}</b><span>지금 복습할 카드</span></div>
        <div class="num"><b>${V.wb}</b><span>내 단어장</span></div>
        <div class="num"><b>${V.cards}</b><span>외운 카드</span></div>
      </div>
      <div class="btns">
        <button class="btn pri" data-v="flash">🃏 ${V.due ? "복습 시작" : "플래시카드"}</button>
        <button class="btn" data-v="study">단어 학습</button>
        <button class="btn" data-v="quiz">퀴즈</button>
        <button class="btn" data-v="wb">단어장</button>
      </div>
    </div>
    <div class="card k-gram">
      <h2>✏️ 문법 <span class="tag">${esc(gLevel)}</span></h2>
      <div class="nums">
        <div class="num ${gDue ? "hot" : ""}"><b>${gDue}</b><span>복습할 문항</span></div>
        <div class="num"><b>${gToday.n || 0}</b><span>오늘 푼 문항</span></div>
        ${Gs ? `<div class="num"><b>${Gs.done}<small style="font-size:.88rem;color:var(--muted)">/${Gs.units}</small></b><span>마친 유닛</span></div>` : ""}
      </div>
      <div>
        <div class="small muted" style="display:flex;justify-content:space-between;margin-bottom:6px"><span>오늘 목표</span><span>${gToday.xp || 0} / ${gGoal} XP</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${goalPct}%"></div></div>
      </div>
      <div class="btns">
        <button class="btn pri" data-g="home">이어 하기</button>
        <button class="btn" data-g="notes">복습노트</button>
        <button class="btn" data-g="map">목차</button>
        <button class="btn" data-g="lectures">강의</button>
      </div>
    </div>
    <div class="card k-book third">
      <h2>📚 E북 <span class="tag">읽기</span></h2>
      ${book ? `<div><b>${esc(book.title)}</b><div class="small muted" style="margin:6px 0">${(book.page || 0) + 1} / ${book.total || "?"}쪽</div>
        <div class="bar-track"><div class="bar-fill" style="background:var(--book);width:${book.total ? Math.round((book.page + 1) / book.total * 100) : 0}%"></div></div></div>`
        : `<div class="muted small">아직 읽은 책이 없어요. 서재에서 저작권이 끝난 고전을 골라 읽어 보세요.</div>`}
      <div class="btns">
        ${book ? `<button class="btn pri" data-book="${esc(book.id)}">이어 읽기</button>` : ""}
        <button class="btn ${book ? "" : "pri"}" data-v="ebook">서재</button>
      </div>
    </div>
    <div class="card third">
      <h2>📅 최근 7일</h2>
      <div class="week">${week.map(x => `<div class="d ${x.today ? "today" : ""}" title="${x.k} · 단어 ${mins(x.v)}분 · 문법 ${mins(x.g)}분">
        <div class="col" style="height:${Math.max(4, Math.round((x.v + x.g) / maxS * 70))}px"><i class="v" style="height:${(x.v / Math.max(1, x.v + x.g)) * 100}%"></i><i class="g" style="height:${(x.g / Math.max(1, x.v + x.g)) * 100}%"></i></div>
        <span>${x.lbl}</span></div>`).join("")}</div>
      <div class="legend"><span><i style="background:var(--pri)"></i>단어</span><span><i style="background:var(--gram)"></i>문법</span></div>
    </div>
    <div class="card third">
      <h2>⭐ 최근 담은 단어</h2>
      ${V.recent && V.recent.length ? `<div class="chips">${V.recent.map(x => `<button class="chip" data-word="${esc(x.w)}">${esc(x.w)}${x.ko ? `<small>${esc(x.ko)}</small>` : ""}</button>`).join("")}</div>`
        : `<div class="muted small">문법 예문이나 E북에서 모르는 단어를 눌러 담아 보세요.</div>`}
    </div>
    <div class="card wide">
      <label class="switch"><input type="checkbox" id="optLookup" ${ST.lookup ? "checked" : ""}> 문법 화면의 영어 문장에서 단어를 누르면 단어 설명 창 띄우기</label>
      <div class="small muted">레슨 예문·표·연습 문제의 문장에서 단어를 누르면 뜻·발음·예문이 나와요. 정답 보기 버튼은 답을 낸 뒤에 확인할 수 있어요. ★를 누르면 그 문장과 함께 '내 단어장'에 담겨 플래시카드·퀴즈로 복습할 수 있어요.</div>
    </div>
  </div>`;
}
$("#homeIn").addEventListener("click", e => {
  const v = e.target.closest("[data-v]"), g = e.target.closest("[data-g]"), bk = e.target.closest("[data-book]"), wd = e.target.closest("[data-word]");
  if (v) { go("vocab"); tryCall("vocab", "tab", v.dataset.v); }
  else if (g) { go("grammar"); tryCall("grammar", "go", g.dataset.g); }
  else if (bk) { go("vocab"); tryCall("vocab", "openBook", bk.dataset.book); }
  else if (wd) { lookup({ raw: wd.dataset.word, ctx: "", rect: wd.getBoundingClientRect(), from: "home" }); }
});
$("#homeIn").addEventListener("change", e => { if (e.target.id === "optLookup") { ST.lookup = e.target.checked; save(); toast(ST.lookup ? "단어 설명 창을 켰어요" : "단어 설명 창을 껐어요"); } });

/* ===== 단어 설명 창 ===== */
let POP = null;
const isMobile = () => matchMedia("(max-width:820px), (pointer:coarse) and (max-width:1400px)").matches;
async function lookup({ raw, ctx, rect, from, spoken }) {
  let r = rect;
  if (from === "grammar") { const fr = F.grammar.getBoundingClientRect(); r = { left: rect.left + fr.left, right: rect.right + fr.left, top: rect.top + fr.top, bottom: rect.bottom + fr.top }; }
  if (!spoken) { const set = readLS("vocab.settings.v1", {}); if (set.clickSpeak !== false) speak(raw); }
  const token = {};
  POP = { raw, ctx, rect: r, token, w: raw.toLowerCase(), e: null, saved: false, loading: true };
  renderPop();
  const d = await tryCall("vocab", "pop", raw);
  if (!POP || POP.token !== token) return;
  if (!d) { POP.loading = false; POP.fail = true; renderPop(); return; }
  Object.assign(POP, d, { loading: false });
  renderPop();
  if (d.e && !d.e.senses) {
    const defs = await tryCall("vocab", "enDefs", d.w);
    if (POP && POP.token === token) { POP.en = defs || []; renderPop(); }
  }
}
function closePop() { POP = null; $("#wpop").classList.remove("on"); $("#wbg").classList.remove("on"); }
function renderPop() {
  if (!POP) return;
  const e = POP.e, pop = $("#wpop");
  const st = n => "★".repeat(n) + "☆".repeat(5 - n);
  let body;
  if (POP.loading) body = `<div class="muted small" style="margin-top:8px">사전 찾는 중…</div>`;
  else if (POP.fail) body = `<div class="muted small" style="margin-top:8px">단어 사전을 아직 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요.</div>`;
  else if (e && e.senses) body = `<ol class="wp-senses">${e.senses.map(s => `<li><span class="pos">${esc(s.pos)}</span>${esc(s.ko)}${s.main ? `<span class="main">주로</span>` : ""}</li>`).join("")}</ol>
        ${e.more ? `<div class="small muted" style="margin-top:4px">외 ${e.more}개 뜻은 '자세히 보기'에서</div>` : ""}
        ${e.ex ? `<div class="wp-ex"><b>예문</b> ${esc(e.ex[0])}<br><span class="muted">${esc(e.ex[1])}</span></div>` : ""}`;
  else if (e) body = `<div class="muted small" style="margin-top:8px">${!POP.en ? "한국어 뜻은 준비 중이에요. 영어 뜻풀이 불러오는 중…" : POP.en.length
        ? `한국어 뜻은 준비 중이에요. 영어 뜻풀이:<ol class="wp-senses">${POP.en.slice(0, 3).map(([p, d]) => `<li><span class="pos">${esc(p)}</span>${esc(d)}</li>`).join("")}</ol>` : "한국어 뜻은 준비 중이에요."}</div>`;
  else body = `<div class="muted small" style="margin-top:8px">단어 목록(2만 개)에 없는 단어예요.</div>`;
  const done = !POP.loading && !POP.fail;
  pop.innerHTML = `
    <div class="wp-head">
      <span class="wp-word">${esc(POP.w)}</span>
      <button class="ic" data-say="${esc(POP.w)}" title="발음 듣기">🔊</button>
      <span class="wp-ipa">${esc(e && e.ipa || "")}</span>
      <button class="wp-x" data-close title="닫기">✕</button>
    </div>
    ${done && POP.raw.toLowerCase().replace(/’/g, "'") !== POP.w ? `<div class="wp-form">'${esc(POP.raw)}'${/['’]/.test(POP.raw) ? " (줄임말)" : ""}의 기본형</div>` : ""}
    ${e ? `<div class="wp-freq"><span class="st">${st(e.stars)}</span> ${e.hot ? "🔥 " : ""}${esc(e.label)}${e.rank ? ` · ${e.rank.toLocaleString()}위` : ""}${e.lvName ? ` · ${esc(e.lvName)}` : ""}</div>` : ""}
    ${body}
    ${POP.ctx ? `<div class="wp-ctx"><b>📌 이 문장에서</b> ${esc(POP.ctx)} <button class="ic" data-say="${esc(POP.ctx)}" title="문장 듣기">🔊</button></div>` : ""}
    ${done ? `<div class="wp-act">
      <button class="btn ${POP.saved ? "" : "pri"}" data-add>${POP.saved ? "✓ 단어장에 있음 · 빼기" : "★ 단어장에 담기"}</button>
      ${e ? `<button class="btn" data-detail>자세히 보기 ›</button>` : `<a class="btn" href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(POP.w)}" target="_blank" rel="noopener">네이버 사전 ↗</a>`}
    </div>` : ""}`;
  pop.classList.add("on");
  $("#wbg").classList.add("on");
  if (isMobile()) { pop.style.left = pop.style.top = ""; }
  else {
    const r = POP.rect, W = Math.min(360, innerWidth - 24);
    pop.style.width = W + "px";
    const left = Math.min(Math.max(12, r.left), innerWidth - W - 12);
    const h = pop.offsetHeight;
    let top = r.bottom + 8;
    if (top + h > innerHeight - 12 && r.top - h - 8 > 12) top = r.top - h - 8;
    pop.style.left = left + "px"; pop.style.top = Math.max(12, Math.min(top, innerHeight - h - 12)) + "px";
  }
}
$("#wbg").addEventListener("click", closePop);
$("#wpop").addEventListener("click", async e => {
  if (!POP) return;
  const say = e.target.closest("[data-say]");
  if (say) { speak(say.dataset.say); return; }
  if (e.target.closest("[data-close]")) { closePop(); return; }
  if (e.target.closest("[data-add]")) {
    const w = POP.w, was = POP.saved;
    await tryCall("vocab", was ? "remove" : "add", w, POP.ctx);
    const now = await tryCall("vocab", "has", w);
    if (POP && POP.w === w) { POP.saved = !!now; renderPop(); }
    toast(now ? `'${w}' 단어장에 담았어요` : `'${w}' 단어장에서 뺐어요`);
    if (cur === "home") renderHome();
    return;
  }
  if (e.target.closest("[data-detail]")) { const w = POP.w; closePop(); go("vocab"); tryCall("vocab", "open", w); }
});
addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
addEventListener("resize", () => { if (POP) renderPop(); });

/* ===== 발음 (영단어 앱에서 고른 목소리·속도를 그대로 씀) ===== */
function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  const set = readLS("vocab.settings.v1", {});
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const vs = speechSynthesis.getVoices();
  const v = vs.find(x => x.name === set.voice) || vs.find(x => /en[-_]US/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang));
  if (v) u.voice = v;
  u.lang = v ? v.lang : "en-US";
  u.rate = set.rate || 0.9;
  speechSynthesis.speak(u);
}

let toastT;
function toast(msg, ms = 2200) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), ms); }

window.ENG = { lookup, closePop, go };   // 시험·디버그용
addEventListener("storage", () => { if (cur === "home") renderHome(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && cur === "home") renderHome(); });
setInterval(() => { if (cur === "home" && !document.hidden) renderHome(); }, 30e3);

// 두 앱이 먼저 다 떠서 'ready' 알림을 놓쳤을 수도 있으니 직접 물어봄
(function poll(n) {
  for (const app of ["vocab", "grammar"]) if (!ready[app]) call(app, "ready").then(ok => { if (ok && !ready[app]) { ready[app] = true; if (cur === "home") renderHome(); } }).catch(() => {});
  if ((!ready.vocab || !ready.grammar) && n < 40) setTimeout(() => poll(n + 1), 1000);
})(0);

renderChip();
go(location.hash.slice(1) || "home");
