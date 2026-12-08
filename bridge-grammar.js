// 통합 영어 앱 ↔ 문법 앱 연결 (sync.py가 grammar/index.html 끝에 붙여 넣어요)
// 문법 화면의 영어 문장에서 단어를 누르면 통합 앱이 영단어 사전 설명 창을 띄웁니다.
// 메시지 방식이라 PC에서 파일로 직접 열어도(file://) 동작해요.
// 정답 보기·단어 카드처럼 '답을 고르는' 버튼은 답을 낸 뒤에만 단어 확인이 돼요.
(function () {
  const P = window.parent !== window ? window.parent : null;
  if (!P) return;
  const tell = m => { try { P.postMessage(Object.assign({ eng: 1 }, m), "*"); } catch (e) {} };
  const readLS = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } };
  const lookupOn = () => readLS("eng.shell.v1", {}).lookup !== false;

  // 통합 앱 홈에 보여 줄 문법 진도 (문법 앱의 S, ready, unitState 등을 그대로 씀)
  const H = {
    ready: () => true,
    stats() {
      const units = ready();
      return { level: LV().ko, units: units.length, done: units.filter(n => unitState(n) === "done").length,
        due: dueKeys().length, wrong: wrongKeys().length, today: todayStat(), goal: S.goal, streak: streak(), xp: S.xp };
    },
    go(route) { go(route); return true; }
  };
  window.GRAM = H;
  addEventListener("message", async ev => {
    const m = ev.data;
    if (ev.source !== P || !m || !m.eng || !m.cmd || !H[m.cmd]) return;
    let result = null, error = null;
    try { result = await H[m.cmd](...(m.args || [])); } catch (e) { error = String(e && e.message || e); }
    ev.source.postMessage({ eng: 1, re: m.id, result, error }, "*");
  });

  let t = 0;
  const ping = () => { const n = Date.now(); if (n - t > 5000) { t = n; tell({ type: "ping", app: "grammar" }); } };
  ["pointerdown", "keydown", "wheel", "touchmove"].forEach(ev => addEventListener(ev, ping, { passive: true, capture: true }));

  // ---------- 단어 터치 ----------
  const SKIP = "button,a,input,textarea,select,label,summary,option,[contenteditable],[role=button],[data-go],[data-view],[onclick],svg,video,.tabbar,.nav,.rail";
  const ANSWER = "[data-opt],[data-pick],[data-sw],.opt,.tile,.sw";      // 답을 고르는 버튼
  const LETTER = /[A-Za-z'’]/;

  function caretAt(x, y) {
    if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); return r ? [r.startContainer, r.startOffset] : null; }
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); return p ? [p.offsetNode, p.offset] : null; }
    return null;
  }
  function wordAt(x, y) {
    const c = caretAt(x, y);
    if (!c || !c[0] || c[0].nodeType !== 3) return null;
    const node = c[0], txt = node.data;
    let s = c[1], e = c[1];
    while (s > 0 && LETTER.test(txt[s - 1])) s--;
    while (e < txt.length && LETTER.test(txt[e])) e++;
    while (s < e && /['’]/.test(txt[s])) s++;
    while (e > s && /['’]/.test(txt[e - 1])) e--;
    const w = txt.slice(s, e);
    if (!/[A-Za-z]/.test(w)) return null;
    const rg = document.createRange(); rg.setStart(node, s); rg.setEnd(node, e);
    const rc = rg.getBoundingClientRect();
    if (x < rc.left - 3 || x > rc.right + 3 || y < rc.top - 3 || y > rc.bottom + 3) return null;   // 단어 바깥(빈 곳)을 누른 경우
    return { w, rect: { left: rc.left, top: rc.top, right: rc.right, bottom: rc.bottom }, node, rg };
  }
  function clean(s) {
    s = (s || "").replace(/\s+/g, " ").trim();
    const ko = s.search(/[가-힣]/);
    if (ko > 0) s = s.slice(0, ko).trim();
    if (!/[A-Za-z]/.test(s) || /[가-힣]/.test(s) || !/\s/.test(s)) return "";   // 문장이 아니면(표 칸의 단어 하나 등) 빼기
    return s.length > 220 ? s.slice(0, 220) + "…" : s;
  }
  function sentenceOf(node, w, box) {
    if (box) return clean(box.innerText);
    const block = node.parentElement && node.parentElement.closest("p,li,td,th,blockquote,h1,h2,h3,h4,figcaption,.q,div");
    const text = ((block ? block.innerText : node.data) || "").replace(/\s+/g, " ").trim();
    const parts = text.split(/(?<=[.!?])\s+|\s[\/·|]\s|\s—\s(?=[가-힣])/);
    const re = new RegExp("\\b" + w.replace(/[’']/g, "['’]") + "\\b", "i");
    return clean(parts.find(p => re.test(p)) || text);
  }

  let mark = null;
  function flash(rg) {
    if (mark) mark.remove();
    const r = rg.getBoundingClientRect();
    mark = document.createElement("div");
    mark.style.cssText = `position:fixed;left:${r.left - 2}px;top:${r.top - 1}px;width:${r.width + 4}px;height:${r.height + 2}px;border-radius:4px;background:rgba(91,91,214,.2);pointer-events:none;z-index:99999;transition:opacity .6s`;
    document.body.appendChild(mark);
    const m = mark; setTimeout(() => { m.style.opacity = "0"; setTimeout(() => m.remove(), 700); }, 1200);
  }
  // 발음은 누른 화면에서 바로 (아이폰은 누른 화면에서만 소리를 낼 수 있어요)
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    const set = readLS("vocab.settings.v1", {});
    if (set.clickSpeak === false) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const vs = speechSynthesis.getVoices();
    const v = vs.find(x => x.name === set.voice) || vs.find(x => /en[-_]US/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang));
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-US"; u.rate = set.rate || 0.9;
    speechSynthesis.speak(u);
  }

  window.addEventListener("click", ev => {
    if (!lookupOn() || ev.button !== 0) return;
    const sel = getSelection();
    if (sel && !sel.isCollapsed && String(sel).trim()) return;   // 글자를 드래그해서 고르는 중
    const tg = ev.target;
    if (!(tg instanceof Element)) return;
    let box = null, steal = false;
    const say = tg.closest(".say[data-reveal]");
    const ans = tg.closest(ANSWER);
    if (say) {                                     // 예문 줄: 영어 부분의 단어만 (나머지는 원래대로 해석 펼치기)
      if (!tg.closest(".en")) return;
      box = say.querySelector(".en"); steal = true;
    } else if (ans) {                              // 답 버튼: 답을 낸 뒤(버튼이 잠긴 뒤)에만
      if (!ans.disabled && !ans.matches("[aria-disabled=true],.locked,.done,.ok,.bad,.right,.wrong")) return;
      steal = true;
    } else {
      if (tg.closest(SKIP)) return;
      for (let el = tg; el && el !== document.body; el = el.parentElement) if (getComputedStyle(el).cursor === "pointer") return;
    }
    const hit = wordAt(ev.clientX, ev.clientY);
    if (!hit) return;
    if (steal) { ev.preventDefault(); ev.stopImmediatePropagation(); }
    flash(hit.rg);
    speak(hit.w);
    tell({ type: "lookup", raw: hit.w, ctx: sentenceOf(hit.node, hit.w, box), rect: hit.rect });
  }, true);
  // 잠긴(disabled) 버튼은 click이 안 생겨서 pointerup으로 따로 받음
  window.addEventListener("pointerup", ev => {
    const b = ev.target instanceof Element && ev.target.closest(ANSWER);
    if (!b || !b.disabled || !lookupOn()) return;
    const hit = wordAt(ev.clientX, ev.clientY);
    if (!hit) return;
    flash(hit.rg); speak(hit.w);
    tell({ type: "lookup", raw: hit.w, ctx: sentenceOf(hit.node, hit.w, null), rect: hit.rect });
  }, true);
  addEventListener("scroll", () => tell({ type: "scroll" }), { passive: true });
  addEventListener("keydown", e => { if (e.key === "Escape") tell({ type: "esc" }); });
  tell({ type: "ready", app: "grammar" });
})();
