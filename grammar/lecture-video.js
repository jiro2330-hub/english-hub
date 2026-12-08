// 강의 영상 (웹 버전 전용)
// 구글 로그인 → 드라이브에서 영상을 받아 이 기기에 저장 → 앱 플레이어로 재생
// 이어 보기·재생 속도·구간 북마크가 PC처럼 되고, 다른 메뉴로 가면 오른쪽 아래 작은 창으로 계속 재생돼요.
// PC에서 index.html을 파일로 열면(file://) 이 파일은 아무것도 바꾸지 않아요 (PC 폴더의 mp4를 그대로 재생).
(function () {
  if (typeof playerHTML !== "function" || typeof bindPlayer !== "function") return;

  const CLIENT_ID = "442464508828-erhni6f3745oje4kpsp3vo65kjkn328h.apps.googleusercontent.com";
  const SCOPE = "https://www.googleapis.com/auth/drive.readonly";
  const TK = "gdrive.token", RET = "gdrive.return", META = "gdrive.videos";
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const say = m => { try { announce(m); } catch (e) { console.log(m); } };

  /* ---------- 1. 구글 로그인에서 돌아온 경우: 주소 # 뒤의 토큰을 저장하고 원래 화면으로 ---------- */
  (function parseReturn() {
    const h = location.hash;
    if (/[#&]access_token=/.test(h) || /[#&]error=/.test(h)) {
      const p = new URLSearchParams(h.slice(1));
      if (p.get("access_token")) ls.set(TK, { t: p.get("access_token"), exp: Date.now() + ((+p.get("expires_in") || 3600) - 60) * 1000 });
      else ls.set("gdrive.err", p.get("error"));
      history.replaceState(null, "", location.pathname + location.search + "#" + (p.get("state") || "lectures"));
    }
    const ret = ls.get(RET); // 통합 앱: 바깥 창에서 로그인하고 돌아온 경우
    if (ret && window.parent !== window) { ls.del(RET); history.replaceState(null, "", location.pathname + "#" + ret); }
  })();
  const token = () => { const x = ls.get(TK); return x && x.t && x.exp > Date.now() ? x.t : null; };

  function login(route) {
    let top = window;
    try { if (window.top !== window && window.top.location.origin === location.origin) top = window.top; } catch (e) {}
    const base = top.location.origin + top.location.pathname.replace(/[^/]*$/, "");
    const inFrame = top !== window;
    if (inFrame) ls.set(RET, route);
    ls.del("gdrive.err");
    top.location.href = "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({
      client_id: CLIENT_ID, redirect_uri: base, response_type: "token", scope: SCOPE,
      include_granted_scopes: "true", state: inFrame ? "grammar" : route
    });
  }

  /* ---------- 2. 이 기기 저장소(IndexedDB) ---------- */
  const DB = {
    p: null,
    open() {
      return this.p || (this.p = new Promise((res, rej) => {
        const r = indexedDB.open("gl-video", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("files");
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
      }));
    },
    async run(mode, fn) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const t = db.transaction("files", mode), q = fn(t.objectStore("files"));
        t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
      });
    },
    get(k) { return this.run("readonly", s => s.get(k)); },
    put(k, v) { return this.run("readwrite", s => s.put(v, k)); },
    del(k) { return this.run("readwrite", s => s.delete(k)); },
    keys() { return this.run("readonly", s => s.getAllKeys()); }
  };
  const CACHED = new Set();
  const meta = ls.get(META) || {};
  const mb = b => (b / 1048576).toFixed(b > 1048576 * 100 ? 0 : 1) + "MB";
  const totalSaved = () => [...CACHED].reduce((s, k) => s + (meta[k] || 0), 0);
  const onPlayerView = () => /^#(lectures|unit\/\d+\/video)/.test(location.hash);
  DB.keys().then(ks => {
    (ks || []).forEach(k => CACHED.add(k));
    if (CACHED.size && onPlayerView() && !(CUR && CUR.v && !CUR.v.paused)) router();
  }).catch(e => console.warn("video db", e));

  /* ---------- 3. 받기 ---------- */
  let DL = null;
  function paintDL() {
    const box = document.querySelector("[data-lv-prog]");
    if (!box || !DL) return;
    const pct = DL.total ? Math.round(DL.got / DL.total * 100) : 0;
    box.hidden = false;
    box.querySelector("i").style.width = (DL.total ? pct : 30) + "%";
    box.querySelector("span").textContent = DL.err ? "받지 못했어요: " + DL.err
      : `받는 중 ${DL.total ? pct + "% · " : ""}${mb(DL.got)}${DL.total ? " / " + mb(DL.total) : ""} — 받는 동안 다른 메뉴로 가도 돼요`;
    box.classList.toggle("err", !!DL.err);
    const b = document.querySelector("[data-lv-dl]"); if (b) b.disabled = !DL.err;
  }
  async function download(l) {
    if (DL && !DL.err) return;
    const t = token();
    if (!t) { login(location.hash.slice(1) || "lectures"); return; }
    DL = { file: l.file, got: 0, total: 0 }; paintDL();
    try {
      const r = await fetch("https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(driveId(l)) + "?alt=media",
        { headers: { Authorization: "Bearer " + t } });
      if (r.status === 401) { ls.del(TK); DL = null; login(location.hash.slice(1) || "lectures"); return; }
      if (!r.ok) {
        let why = "HTTP " + r.status;
        try { const j = await r.json(); if (j.error && j.error.message) why += " · " + j.error.message; } catch (e) {}
        throw new Error(why);
      }
      DL.total = +r.headers.get("Content-Length") || 0;
      const rd = r.body.getReader(), chunks = [];
      for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); DL.got += value.length; paintDL(); }
      const blob = new Blob(chunks, { type: "video/mp4" });
      await DB.put(l.file, blob);
      CACHED.add(l.file); meta[l.file] = blob.size; ls.set(META, meta);
      try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
      DL = null; say(`강의 ${l.no}를 이 기기에 저장했어요`);
      if (onPlayerView() && !(CUR && CUR.v && !CUR.v.paused)) router();
    } catch (e) {
      DL.err = String(e && e.message || e); paintDL();
    }
  }
  async function remove(file) {
    if (CUR && CUR.file === file) closeMini(true);
    await DB.del(file); CACHED.delete(file); delete meta[file]; ls.set(META, meta);
    say("이 기기에서 지웠어요"); router();
  }

  /* ---------- 4. 화면 ---------- */
  const ORIG_HTML = playerHTML, ORIG_BIND = bindPlayer;
  const tabsOf = (l, others) => others && others.length > 1 ? `<div class="row" style="margin-bottom:14px">${others.map(o =>
    `<button class="btn sm ${o.no === l.no ? "ink" : ""}" data-lec="${o.no}">강의 ${o.no} · ${unitRange(o)}</button>`).join("")}</div>` : "";
  const markForm = (l, drive) => `<div class="vmark-form">${drive ? `<input class="text" data-vm-time maxlength="8" placeholder="12:30" aria-label="북마크 시점">` : ""}<input class="text" data-vm-note maxlength="60" placeholder="${drive ? "메모 (예: 상태동사 설명)" : "지금 시점에 메모 (예: 상태동사 설명)"}">
      <select data-vm-unit aria-label="연결할 유닛">${(() => { const r = []; for (let n = l.units[0]; n <= l.units[1]; n++) r.push(`<option value="${n}">${uL(n)}</option>`); return r.join(""); })()}</select>
      <button class="btn sm ink" data-vm-add>${icon("note")}구간 북마크</button></div>
    <div data-vm-list>${vmarkList(l.file)}</div>`;
  const metaRow = (l, right) => `<div class="vid-meta"><div><b>강의 ${l.no}. ${esc(l.orig)}</b>
      <div class="muted" style="font-size:.875rem">이 앱 기준 ${unitRange(l)} · 강의는 다른 판 기준이라 유닛 번호가 조금 달라요</div></div>${right}</div>`;

  // 이 기기에 저장된 강의: 앱 플레이어
  function localHTML(l, others) {
    const pos = S.vpos[l.file];
    return `${tabsOf(l, others)}<section class="card player" data-file="${l.file}" data-drive="0">
    <video controls preload="metadata" playsinline data-lv-file="${l.file}"></video>
    <p class="vid-msg" hidden>저장된 영상을 열지 못했어요. 아래 '이 기기에서 지우기' 후 다시 받아 주세요.</p>
    ${metaRow(l, `<div class="seg" role="group" aria-label="재생 속도">${[1, 1.25, 1.5, 1.75].map(r => `<button class="${S.vrate === r ? "on" : ""}" data-rate="${r}">${r}×</button>`).join("")}</div>`)}
    ${pos > 30 ? `<p class="muted" style="font-size:.875rem;margin:10px 0 0">지난번 ${fmtTime(pos)}까지 봤어요. 그 지점부터 이어서 재생해요.</p>` : ""}
    <p class="muted lv-saved">💾 이 기기에 저장됨${meta[l.file] ? " · " + mb(meta[l.file]) : ""} · 받은 강의 ${CACHED.size}개 ${mb(totalSaved())} · <button class="linkish" data-lv-del>이 기기에서 지우기</button></p>
    ${markForm(l, false)}
  </section>`;
  }
  // 아직 안 받은 강의: 받기 카드
  function dlHTML(l, others) {
    const logged = !!token(), err = ls.get("gdrive.err");
    const busy = DL && DL.file === l.file && !DL.err;
    return `${tabsOf(l, others)}<section class="card player" data-file="${l.file}" data-drive="1">
    <div class="lv-get">
      <div class="lv-ic">⬇</div>
      <b>강의 ${l.no}을 이 기기에 받아서 볼까요?</b>
      <p>한 번 받으면 다음부터 바로 재생되고, 어디까지 봤는지 기억해서 그 지점부터 이어서 재생해요. 다른 메뉴로 가도 작은 창으로 계속 볼 수 있어요.<br>
      기초 강의는 약 50MB, 중급은 약 100MB예요. 와이파이에서 받는 걸 권해요.</p>
      ${err ? `<p class="lv-err">구글 로그인이 취소되었거나 실패했어요 (${esc(err)}). 다시 시도해 주세요.</p>` : ""}
      <button class="btn ink" data-lv-dl ${busy ? "disabled" : ""}>${logged ? "⬇ 받아서 재생" : "Google 로그인하고 받기"}</button>
      <div class="lv-prog" data-lv-prog hidden><div><i></i></div><span></span></div>
      ${!NO_EMBED ? `<button class="linkish" data-lv-drive>받지 않고 드라이브 플레이어로 바로 보기</button>`
        : `<a class="linkish" href="https://drive.google.com/file/d/${encodeURIComponent(driveId(l))}/view" target="_blank" rel="noopener">받지 않고 드라이브에서 열기</a>`}
      ${CACHED.size ? `<span class="muted" style="font-size:.8125rem">이 기기에 받은 강의 ${CACHED.size}개 · ${mb(totalSaved())}</span>` : ""}
    </div>
    ${metaRow(l, `<button class="btn sm" data-vm-done>${icon("check")}시청 완료</button>`)}
    ${markForm(l, true)}
  </section>`;
  }
  window.playerHTML = function (l, others, viaDrive) {
    if (!l || !ON_WEB) return ORIG_HTML(l, others, viaDrive);
    if (CACHED.has(l.file)) return localHTML(l, others);
    if (viaDrive || !driveId(l)) return ORIG_HTML(l, others, viaDrive);
    return dlHTML(l, others);
  };

  /* ---------- 5. 재생·작은 창 ---------- */
  let CUR = null; // { v, file, url, title, route }
  const MB = document.createElement("div");
  MB.className = "lv-mini"; MB.hidden = true;
  MB.innerHTML = `<div class="lv-mini-bar" title="끌어서 옮기기"><span class="lv-grip" aria-hidden="true">⠿</span><span class="lv-mini-t"></span><button data-lv-size title="2배로 키우기" aria-label="2배로 키우기">2×</button><button data-lv-big title="강의 화면으로" aria-label="강의 화면으로">⤢</button><button data-lv-x title="닫기" aria-label="닫기">✕</button></div><div class="lv-mini-v"></div>`;
  document.body.appendChild(MB);
  // 크기(기본·2배)와 위치(놓은 자리)를 기억
  const MS = Object.assign({ big: false, x: null, y: null }, ls.get("gdrive.mini") || {});
  const saveMS = () => ls.set("gdrive.mini", { big: MS.big, x: MS.x, y: MS.y });
  const baseW = () => innerWidth <= 900 ? Math.min(300, innerWidth * 0.62) : Math.min(340, innerWidth * 0.46);
  function layout() {
    const w = MS.big ? Math.min(baseW() * 2, innerWidth - 24) : baseW();
    MB.style.width = Math.round(w) + "px";
    const sb = MB.querySelector("[data-lv-size]");
    sb.textContent = MS.big ? "1×" : "2×";
    sb.title = sb.ariaLabel = MS.big ? "원래 크기로" : "2배로 키우기";
    if (MS.x == null) { MB.classList.remove("free"); MB.style.left = MB.style.top = ""; return; }
    // 화면 밖으로 나가지 않게 맞춤
    const r = MB.getBoundingClientRect(), h = r.height || w * 0.75 + 40;
    MS.x = Math.max(8, Math.min(MS.x, innerWidth - w - 8));
    MS.y = Math.max(8, Math.min(MS.y, innerHeight - h - 8));
    MB.classList.add("free");
    MB.style.left = MS.x + "px"; MB.style.top = MS.y + "px";
  }
  function openMini() {
    MB.querySelector(".lv-mini-v").appendChild(CUR.v);
    MB.querySelector(".lv-mini-t").textContent = CUR.title;
    MB.hidden = false;
    layout();
  }
  MB.querySelector("[data-lv-size]").onclick = () => {
    const r = MB.getBoundingClientRect();
    MS.big = !MS.big;
    if (MS.x != null) { // 오른쪽·아래 끝을 기준으로 커지게 (화면 밖으로 밀려나지 않게)
      const w2 = MS.big ? Math.min(baseW() * 2, innerWidth - 24) : baseW();
      MS.x = r.right - w2; MS.y = r.bottom - (w2 * 0.75 + (r.height - r.width * 0.75));
    }
    layout(); saveMS();
  };
  addEventListener("resize", () => { if (!MB.hidden) layout(); });
  function closeMini(stop) {
    MB.hidden = true;
    if (stop && CUR) { try { CUR.v.pause(); } catch (e) {} CUR.v.remove(); URL.revokeObjectURL(CUR.url); CUR = null; }
  }
  MB.querySelector("[data-lv-big]").onclick = () => { if (CUR) go(CUR.route); };
  MB.querySelector("[data-lv-x]").onclick = () => closeMini(true);
  // 제목 줄을 끌어서 원하는 자리로 (놓은 자리에 그대로 머묾)
  (function drag() {
    const bar = MB.querySelector(".lv-mini-bar"); let st = null;
    bar.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      const r = MB.getBoundingClientRect();
      st = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      bar.setPointerCapture(e.pointerId); MB.classList.add("drag", "free");
      MB.style.left = r.left + "px"; MB.style.top = r.top + "px";
      e.preventDefault();
    });
    bar.addEventListener("pointermove", e => {
      if (!st) return;
      MS.x = e.clientX - st.dx; MS.y = e.clientY - st.dy;
      MB.style.left = MS.x + "px"; MB.style.top = MS.y + "px";
    });
    const end = () => { if (!st) return; st = null; MB.classList.remove("drag"); layout(); saveMS(); };
    bar.addEventListener("pointerup", end); bar.addEventListener("pointercancel", end);
  })();

  window.bindPlayer = function (unitNo) {
    const box = $app.querySelector(".player");
    const nv = box && box.querySelector("video[data-lv-file]");
    let handed = false;
    if (nv && CUR && CUR.file === nv.dataset.lvFile) {
      // 같은 강의가 작은 창에서 재생 중이면, 그 영상을 그대로 큰 화면으로 옮김 (끊기지 않음)
      nv.replaceWith(CUR.v); closeMini(false); handed = true;
    } else if (box && CUR && CUR.file !== (box.dataset.file)) {
      closeMini(true);
    }
    ORIG_BIND(unitNo);
    if (!box) return;
    const file = box.dataset.file, lec = LECS.find(x => x.file === file);
    const v = box.querySelector("video[data-lv-file]");
    if (v && !handed) {
      DB.get(file).then(blob => {
        if (!blob) { CACHED.delete(file); router(); return; }
        const url = URL.createObjectURL(blob);
        v.src = url;
        CUR = { v, file, url, title: lec ? `강의 ${lec.no}. ${lec.orig}` : file, route: location.hash.slice(1) };
      }).catch(() => { const m = box.querySelector(".vid-msg"); if (m) m.hidden = false; });
    } else if (handed) CUR.route = location.hash.slice(1);
    const dl = box.querySelector("[data-lv-dl]");
    if (dl && lec) { dl.onclick = () => download(lec); if (DL && DL.file === file) paintDL(); }
    const dv = box.querySelector("[data-lv-drive]");
    if (dv && lec) dv.onclick = () => {
      const tmp = document.createElement("div"); tmp.innerHTML = ORIG_HTML(lec, null, true);
      box.replaceWith(tmp.querySelector(".player")); ORIG_BIND(unitNo);
    };
    const del = box.querySelector("[data-lv-del]");
    if (del) del.onclick = () => { if (confirm("이 강의 영상을 이 기기에서 지울까요? 다시 보려면 다시 받아야 해요.")) remove(file); };
    if (!unitNo) $app.querySelectorAll("[data-play]").forEach(b => {
      const l = LECS.find(x => x.no === +b.dataset.play);
      if (l && CACHED.has(l.file) && !b.querySelector(".lv-badge")) b.querySelector("b").insertAdjacentHTML("afterend", ` <span class="lv-badge">💾 저장됨</span>`);
    });
  };
  // 다른 메뉴로 옮겨 가면: 재생 중이던 영상을 작은 창으로 (화면을 다시 그린 바로 뒤, 같은 순간에 옮겨야 끊기지 않음)
  addEventListener("hashchange", () => {
    if (!CUR || !CUR.v) return;
    if (CUR.v.isConnected && !MB.contains(CUR.v)) return;
    if (MB.contains(CUR.v)) return;
    if (CUR.v.paused) { URL.revokeObjectURL(CUR.url); CUR = null; return; }
    openMini();
  });

  /* ---------- 6. 모양 ---------- */
  const css = document.createElement("style");
  css.textContent = `
.lv-get{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:28px 18px;border-radius:18px;background:var(--card-2)}
.lv-get .lv-ic{width:64px;height:64px;border-radius:50%;background:var(--ink);color:var(--card);display:grid;place-items:center;font-size:1.75rem}
.lv-get b{font-size:1.125rem}
.lv-get p{margin:0;max-width:560px;color:var(--ink-2);font-size:.9375rem;line-height:1.6}
.lv-err{color:#d6455d !important}
.lv-prog{width:100%;max-width:420px;display:grid;gap:6px}
.lv-prog>div{height:10px;border-radius:10px;background:var(--line);overflow:hidden}
.lv-prog i{display:block;height:100%;width:0;background:var(--cobalt,#3355ff);border-radius:10px;transition:width .3s}
.lv-prog span{font-size:.8125rem;color:var(--muted)}
.lv-prog.err span{color:#d6455d}
.lv-saved{font-size:.8125rem;margin:10px 0 0}
.lv-badge{font-size:.75rem;font-weight:700;color:var(--muted)}
.lv-mini{position:fixed;z-index:1000;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));background:#000;border-radius:14px;overflow:hidden;box-shadow:0 14px 40px rgba(10,12,30,.4)}
.lv-mini.free{right:auto;bottom:auto}
.lv-mini.drag{opacity:.88;box-shadow:0 20px 50px rgba(10,12,30,.5)}
.lv-mini-bar{display:flex;align-items:center;gap:6px;padding:6px 6px 6px 8px;background:#14172e;color:#fff;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none}
.lv-mini.drag .lv-mini-bar{cursor:grabbing}
.lv-grip{font-size:1rem;opacity:.6;line-height:1}
.lv-mini-t{flex:1;font-size:.75rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lv-mini-bar button{border:0;background:rgba(255,255,255,.14);color:#fff;min-width:36px;height:32px;border-radius:8px;font-size:.875rem;font-weight:800}
.lv-mini video{display:block;width:100%;aspect-ratio:4/3;background:#000}
@media (max-width:900px){.lv-mini:not(.free){bottom:calc(88px + env(safe-area-inset-bottom))}}
`;
  document.head.appendChild(css);
})();
