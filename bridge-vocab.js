// 통합 영어 앱 ↔ 영단어 아하! 연결 (sync.py가 vocab/index.html 끝에 붙여 넣어요)
// 통합 앱이 메시지로 부탁하면 영단어 앱의 함수(lemma, senses, addWord …)로 답해 줍니다.
// 메시지 방식이라 PC에서 파일로 직접 열어도(file://) 동작해요.
(function () {
  const P = window.parent !== window ? window.parent : null;
  if (!P) return;
  const tell = m => { try { P.postMessage(Object.assign({ eng: 1 }, m), "*"); } catch (e) {} };

  function info(w) {
    const e = MAP.get(w);
    if (!e) return null;
    const ss = senses(e), f = freqInfo(e);
    return {
      w: e.w, ipa: e.ipa || "", lvName: (typeof LV !== "undefined" && LV[lvOf(e)]) || "",
      senses: ss ? ss.slice(0, 4).map(s => ({ pos: s.pos, ko: s.ko, main: !!s.main })) : null,
      more: ss ? Math.max(0, ss.length - 4) : 0,
      ex: ss && ss[0].ex && ss[0].ex[0] ? ss[0].ex[0] : null,
      stars: f.stars, label: f.label, rank: f.rank, hot: f.hot
    };
  }
  const H = {
    ready: () => typeof MAP !== "undefined" && MAP.size > 0,
    // 설명 창에 필요한 것을 한 번에
    pop(raw) { const w = lemma(raw); return { w, e: info(w), saved: !!wb[w] }; },
    async enDefs(w) { const e = MAP.get(w); return e ? await loadEn(e) : []; },
    has: w => !!wb[w],
    add: (w, ctx) => { addWord(w, ctx || "", { from: "문법" }); return true; },
    remove: w => { removeWord(w); return true; },
    tab: t => { setTab(t); return true; },
    open: w => { setTab("study"); select(w, true); return true; },
    settings: () => JSON.parse(JSON.stringify(settings)),
    stats() {
      const now = Date.now();
      const list = Object.values(wb).sort((a, b) => (b.at || 0) - (a.at || 0));
      return {
        wb: list.length,
        recent: list.slice(0, 8).map(x => ({ w: x.w, ko: (MAP.get(x.w) && mainKo(MAP.get(x.w))) || "" })),
        due: Object.keys(srs).filter(w => srs[w].d <= now).length,
        cards: Object.keys(srs).length
      };
    },
    async lastBook() {
      const pos = ebPos();
      const id = Object.keys(pos).sort((a, b) => (pos[b].at || 0) - (pos[a].at || 0))[0];
      if (!id) return null;
      if (!(VOCAB.classics || []).length) { try { await loadScript("classics/library.js"); } catch (e) {} }
      const meta = libBooks().find(b => b.id === id) || (EB.myBooks || []).find(b => b.id === id);
      return { id, title: meta ? meta.title : "최근 읽은 책", page: pos[id].page, total: pos[id].total, at: pos[id].at };
    },
    openBook: id => { setTab("ebook"); openBookById(id); return true; }
  };
  window.AHA = H;

  addEventListener("message", async ev => {
    const m = ev.data;
    if (ev.source !== P || !m || !m.eng || !m.cmd || !H[m.cmd]) return;
    let result = null, error = null;
    try { result = await H[m.cmd](...(m.args || [])); } catch (e) { error = String(e && e.message || e); }
    ev.source.postMessage({ eng: 1, re: m.id, result, error }, "*");
  });

  // 통합 앱에 학습 중임을 알림(학습 시간 계산용)
  let t = 0;
  const ping = () => { const n = Date.now(); if (n - t > 5000) { t = n; tell({ type: "ping", app: "vocab" }); } };
  ["pointerdown", "keydown", "wheel", "touchmove"].forEach(ev => addEventListener(ev, ping, { passive: true, capture: true }));
  tell({ type: "ready", app: "vocab" });
})();
