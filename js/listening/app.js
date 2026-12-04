/* StepwiseEnglish · Listening app. Kontent: listening-data.js */
(function () {
  "use strict";
  const D = window.LISTENING_DATA, root = document.getElementById("listening-app");
  if (!D || !root) return;
  if (!document.querySelector('meta[name="viewport"]')) { const m = document.createElement("meta"); m.name = "viewport"; m.content = "width=device-width, initial-scale=1"; document.head.appendChild(m); }
  const $ = s => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const KEY = "stepwise-listening-progress";
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { } };

  const STEPS = ["Pre-listening", "First listening", "Second listening", "Transcript", "Vocabulary", "Final assessment"];
  const SPEEDS = [0.75, 1, 1.25, 1.5];
  const firstLvl = D.defaultLevel || D.levels.find(v => D.lessons.some(l => l.level === v)) || "all";
  const S = { level: firstLvl, q: "", cat: "all", topic: "all", lesson: null, step: 0, ans: {}, chk: {}, showTr: false, showUz: false, hideV: false, result: null };
  let P = null; // audio player state

  const catTitle = id => (D.categories.find(c => c.id === id) || {}).title || id;
  const finalQs = l => l.final || [...l.first, ...l.second];
  const qsFor = k => k === "first" ? S.lesson.first : k === "second" ? S.lesson.second : finalQs(S.lesson);
  const right = (q, v) => v === undefined ? false : q.type === "mcq" ? v === q.answer : q.type === "tf" ? v === (q.answer ? "T" : "F") : q.answer.toLowerCase().split("|").includes(String(v).trim().toLowerCase());
  const ansText = q => q.type === "mcq" ? q.options[q.answer] : q.type === "tf" ? (q.answer ? "True" : "False") : q.answer.split("|")[0];
  const given = (q, v) => v === undefined || v === "" ? "—" : q.type === "mcq" ? q.options[v] : q.type === "tf" ? (v === "T" ? "True" : "False") : v;

  /* ---------- BROWSE: search, level, category, topic, list ---------- */
  function filtered() {
    const q = S.q.trim().toLowerCase();
    if (q) return D.lessons.filter(l => [l.title, l.topic, l.type, l.level, catTitle(l.category), l.summary].join(" ").toLowerCase().includes(q));
    return D.lessons.filter(l => (S.level === "all" || l.level === S.level) && (S.cat === "all" || l.category === S.cat) && (S.topic === "all" || l.topic === S.topic));
  }
  function renderList() {
    const list = filtered();
    $("#count").textContent = S.q.trim() ? `${list.length} results in all levels` : `${list.length} ${list.length === 1 ? "lesson" : "lessons"}`;
    $("#list").innerHTML = list.length ? list.map((l, i) => { const r = saved[l.id]; return `<button class="row ${r && r.done ? "done" : ""}" data-act="open" data-id="${l.id}"><span class="num">${String(i + 1).padStart(2, "0")}</span><span><h3>${esc(l.title)}</h3><span class="muted">${l.level} · ${esc(l.type)} · ${fmt(l.duration)} · ${esc(l.topic)}</span></span><span class="tag ${r && r.done ? "ok" : ""}">${r && r.done ? `Completed ${r.score}/${r.total}` : "New"}</span></button>`; }).join("") : `<div class="empty">Dars topilmadi. Boshqa so'z yoki filtrni sinab ko'ring.</div>`;
  }
  function browse() {
    stopAudio(); S.lesson = null;
    const pool = D.lessons.filter(l => (S.level === "all" || l.level === S.level) && (S.cat === "all" || l.category === S.cat));
    const topics = [...new Set(pool.map(l => l.topic))];
    if (S.topic !== "all" && !topics.includes(S.topic)) S.topic = "all";
    const done = Object.values(saved).filter(r => r.done);
    const acc = done.length ? Math.round(done.reduce((a, r) => a + r.score / r.total, 0) / done.length * 100) : 0;
    const lv = (v, label, n) => `<button class="lvl" aria-pressed="${v === S.level}" data-act="level" data-v="${v}">${label}<small>${n}</small></button>`;
    root.innerHTML = `<div class="wrap">
      <header><h1>Listening</h1><p class="lead">Listen carefully. Understand naturally. Progress step by step.</p>
        <p class="muted" style="margin-top:6px">${done.length}/${D.lessons.length} completed${done.length ? ` · ${acc}% accuracy` : ""}</p></header>
      <input class="search" id="q" type="search" placeholder="Search lessons by title, topic or level" value="${esc(S.q)}" aria-label="Search lessons" autocomplete="off">
      <div class="levels" role="group" aria-label="Level">${lv("all", "All", D.lessons.length)}${D.levels.map(v => lv(v, v, D.lessons.filter(l => l.level === v).length)).join("")}</div>
      <div class="bar" role="group" aria-label="Category"><button class="chip" aria-pressed="${S.cat === "all"}" data-act="cat" data-v="all">All categories</button>${D.categories.map(c => `<button class="chip" aria-pressed="${c.id === S.cat}" data-act="cat" data-v="${c.id}">${esc(c.title)}</button>`).join("")}</div>
      <div class="meta"><span class="muted" id="count"></span><select id="topic" aria-label="Topic"><option value="all">All topics</option>${topics.map(t => `<option ${t === S.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div>
      <div class="rows" id="list"></div></div>`;
    renderList();
  }

  /* ---------- LESSON WORKSPACE ---------- */
  function openLesson(id) {
    const l = D.lessons.find(x => x.id === id); if (!l) return;
    stopAudio();
    Object.assign(S, { lesson: l, step: 0, ans: {}, chk: {}, showTr: false, showUz: false, hideV: false, result: null });
    root.innerHTML = `<div class="wrap"><section>
      <button class="back" data-act="back">← All lessons</button>
      <h1 style="font-size:2rem">${esc(l.title)}</h1>
      <p class="muted">${l.level} · ${esc(catTitle(l.category))} · ${esc(l.accent)} · ${fmt(l.duration)}</p>
      <div class="card player">
        <div><input type="range" id="pseek" min="0" max="${l.duration}" step="1" value="0" aria-label="Seek"><div class="times"><span id="pcur">0:00</span><span id="ptot">${fmt(l.duration)}</span></div></div>
        <div class="ctrl"><button class="ico" data-act="skip" data-v="-10" aria-label="Back 10 seconds">−10</button><button class="play" id="pplay" data-act="toggle" aria-label="Play">▶</button><button class="ico" data-act="skip" data-v="10" aria-label="Forward 10 seconds">+10</button><button class="btn ghost" data-act="replay">Replay audio</button></div>
        <div class="speeds"><span class="muted">Playback speed</span>${SPEEDS.map(v => `<button class="chip" data-act="speed" data-v="${v}">${v}x</button>`).join("")}</div>
        <p class="note" id="pnote"></p></div>
      <nav class="steps" aria-label="Lesson steps">${STEPS.map((s, i) => `<button class="step" data-act="step" data-i="${i}">${i + 1}. ${s}</button>`).join("")}</nav>
      <div class="card" id="body"></div></section></div>`;
    bindPlayer(l); setStep(0); window.scrollTo(0, 0);
  }

  function setStep(i) {
    S.step = i; const l = S.lesson;
    root.querySelectorAll(".step").forEach((b, j) => b.setAttribute("aria-current", j === i));
    const next = (to, label) => `<div class="actions"><button class="btn" data-act="step" data-i="${to}">${label}</button></div>`;
    let h = "";
    if (i === 0) h = `<h2>Pre-listening</h2><p>${esc(l.summary)}</p><h3 style="margin:18px 0 10px">Key vocabulary</h3><div class="vgrid">${l.vocab.map(v => `<div class="vcard"><b>${esc(v.w)}</b><span>${esc(v.uz)}</span></div>`).join("")}</div>${next(1, "Start first listening")}`;
    if (i === 1) h = `<h2>First listening</h2><p class="muted">Listen once and focus on the main idea.</p>${qHTML(l.first, "first", true)}${next(2, "Continue to second listening")}`;
    if (i === 2) h = `<h2>Second listening</h2><p class="muted">Listen again for details.</p>${qHTML(l.second, "second", true)}${next(3, "Check the transcript")}`;
    if (i === 3) h = S.showTr ? `<h2>Transcript</h2><div class="actions" style="margin:0 0 8px"><button class="btn ghost" data-act="uz">${S.showUz ? "Hide" : "Show"} Uzbek translation</button><button class="btn ghost" data-act="hidetr">Hide transcript</button></div>${l.transcript.map(t => `<div class="line"><small>${esc(t.who)}</small>${esc(t.en).replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>")}${S.showUz ? `<div class="muted">${esc(t.uz)}</div>` : ""}</div>`).join("")}${next(4, "Review vocabulary")}`
      : `<h2>Transcript</h2><p class="muted">Avval tinglang, keyin tekshiring. Matn yashirilgan.</p><div class="actions"><button class="btn" data-act="showtr">Show transcript</button></div>`;
    if (i === 4) h = `<h2>Vocabulary review</h2><div class="actions" style="margin:0 0 12px"><button class="btn ghost" data-act="hv">${S.hideV ? "Show" : "Hide"} translations</button></div><div class="vgrid">${l.vocab.map(v => `<div class="vcard"><b>${esc(v.w)}</b><span>${S.hideV ? "••••" : esc(v.uz)}</span><em>${esc(v.ex)}</em></div>`).join("")}</div>${next(5, "Start final assessment")}`;
    if (i === 5) h = S.result ? resultHTML(l) : `<h2>Final assessment</h2><p class="muted">${finalQs(l).length} questions. Answer all, then check your result.</p>${qHTML(finalQs(l), "final", false)}<div class="actions"><button class="btn" data-act="submit">Check results</button></div>`;
    $("#body").innerHTML = h;
  }

  function qHTML(qs, key, instant) {
    return qs.map((q, i) => {
      const v = (S.ans[key] || {})[i], done = instant && (S.chk[key] || {})[i];
      const cls = (val, ok) => done ? (ok ? "ok" : v === val ? "bad" : "") : v === val ? "sel" : "";
      const btn = (val, label, ok) => `<button class="opt ${cls(val, ok)}" ${done ? "disabled" : ""} data-act="pick" data-k="${key}" data-i="${i}" data-v="${val}">${esc(label)}</button>`;
      let text = esc(q.q), body = "";
      if (q.type === "mcq") body = `<div class="opts">${q.options.map((o, j) => btn(j, o, j === q.answer)).join("")}</div>`;
      else if (q.type === "tf") body = `<div class="opts">${btn("T", "True", q.answer)}${btn("F", "False", !q.answer)}</div>`;
      else {
        const p = q.q.split("___");
        text = `${esc(p[0])}<input class="gap ${done ? (right(q, v) ? "good" : "no") : ""}" data-k="${key}" data-i="${i}" value="${esc(v || "")}" ${done ? "disabled" : ""} aria-label="Answer ${i + 1}" autocomplete="off">${esc(p[1] || "")}`;
        if (instant && !done) body = `<div class="opts"><button class="btn ghost" data-act="chkgap" data-k="${key}" data-i="${i}">Check</button></div>`;
      }
      const fb = done ? `<p class="why">${right(q, v) ? "Correct." : "Correct answer: " + esc(ansText(q)) + "."} ${esc(q.why || "")}</p>` : "";
      return `<div class="q"><p><b>${i + 1}.</b> ${text}</p>${body}${fb}</div>`;
    }).join("");
  }

  function resultHTML(l) {
    const r = S.result, pct = Math.round(r.sc / r.total * 100), qs = finalQs(l);
    const sib = D.lessons.filter(x => x.level === l.level), nx = sib[sib.indexOf(l) + 1];
    return `<h2>Your performance</h2><p class="score">${r.sc}/${r.total}</p><p class="muted">Correct answers · ${pct}% accuracy</p>
      <p style="margin-top:10px">${pct >= 60 ? "Lesson completed. Review your mistakes and continue to the next lesson." : "Review your mistakes and try again. You need 60% to complete the lesson."}</p>
      ${r.wrong.map(i => `<div class="wrong"><b>${i + 1}. ${esc(qs[i].q)}</b><br>Your answer: ${esc(given(qs[i], (S.ans.final || {})[i]))} · Correct: ${esc(ansText(qs[i]))}${qs[i].why ? `<br><span class="muted">${esc(qs[i].why)}</span>` : ""}</div>`).join("")}
      <div class="actions"><button class="btn" data-act="retry">Try again</button><button class="btn ghost" data-act="step" data-i="3">Review transcript</button>${nx ? `<button class="btn ghost" data-act="open" data-id="${nx.id}">Next lesson</button>` : ""}<button class="btn ghost" data-act="back">All lessons</button></div>`;
  }

  /* ---------- AUDIO PLAYER (lokal mp3) ---------- */
  function stopAudio() { const p = P; P = null; if (p) { p.a.pause(); p.a.removeAttribute("src"); } }

  // "a1_audio_011.mp3" yoki "audio/a1_audio_011.mp3" — ikkalasi ham ishlaydi
  function candidates(p) {
    if (!p) return [];
    if (/^(https?:|\/)/.test(p)) return [p];
    if (!p.includes("/")) p = (D.audioBase || "audio/") + p;
    return [p, "../" + p, "/" + p].map(x => x.replace(/ /g, "%20"));
  }

  function bindPlayer(l) {
    const a = new Audio(), c = candidates(l.audio); let n = 0;
    a.preload = "auto";
    P = { a, l, speed: 1, playing: false, err: "" };
    const url = i => new URL(c[i], location.href).href;
    const load = () => { a.src = url(n); a.load(); };
    if (!c.length) P.err = "Bu darsga audio fayl biriktirilmagan (audio maydoni bo'sh).";
    else {
      a.addEventListener("error", () => {
        if (!P || P.a !== a) return;
        if (n < c.length - 1) { n++; load(); return; }
        P.err = `Audio ochilmadi: ${url(0)}\nFayl shu manzilda borligini va nomi (katta-kichik harf) to'g'riligini tekshiring.` + (location.protocol === "file:" ? "\nSahifani lokal server orqali oching: python3 -m http.server" : "");
        P.playing = false; ui();
      });
      load();
    }
    ["timeupdate", "loadedmetadata", "durationchange", "canplay"].forEach(ev => a.addEventListener(ev, () => { a.playbackRate = P ? P.speed : 1; ui(); }));
    a.addEventListener("play", () => { if (P && P.a === a) { P.playing = true; ui(); } });
    ["pause", "ended"].forEach(ev => a.addEventListener(ev, () => { if (P && P.a === a) { P.playing = false; ui(); } }));
    ui();
  }

  function ui() {
    if (!P || !$("#pplay")) return;
    const a = P.a, dur = isFinite(a.duration) && a.duration > 0 ? a.duration : P.l.duration;
    $("#pplay").textContent = P.playing ? "❚❚" : "▶";
    $("#pplay").setAttribute("aria-label", P.playing ? "Pause" : "Play");
    $("#ptot").textContent = fmt(dur); $("#pcur").textContent = fmt(a.currentTime || 0);
    $("#pseek").max = dur; $("#pseek").value = a.currentTime || 0;
    root.querySelectorAll(".player button[data-act]:not([data-act=speed]),#pseek").forEach(b => b.disabled = !!P.err);
    const n = $("#pnote"); n.textContent = P.err || "Replay audio: unlimited"; n.className = "note" + (P.err ? " err" : ""); n.style.whiteSpace = "pre-line";
    root.querySelectorAll('[data-act="speed"]').forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === P.speed));
  }

  function player(act, v) {
    if (!P || P.err) return; const a = P.a;
    if (act === "toggle") { if (a.paused) a.play().catch(() => { }); else a.pause(); }
    if (act === "replay") { a.currentTime = 0; a.play().catch(() => { }); }
    if (act === "skip") a.currentTime = Math.max(0, Math.min(a.duration || P.l.duration, a.currentTime + (+v)));
    if (act === "speed") { P.speed = +v; a.playbackRate = P.speed; ui(); }
  }

  /* ---------- EVENTS ---------- */
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const d = b.dataset, act = d.act;
    if (["toggle", "replay", "skip", "speed"].includes(act)) return player(act, d.v);
    if (act === "level") { S.level = d.v; S.q = ""; S.cat = "all"; S.topic = "all"; browse(); }
    else if (act === "cat") { S.cat = d.v; S.q = ""; S.topic = "all"; browse(); }
    else if (act === "open") openLesson(d.id);
    else if (act === "back") { browse(); window.scrollTo(0, 0); }
    else if (act === "step") { setStep(+d.i); root.querySelector(".steps").scrollIntoView({ block: "start" }); }
    else if (act === "pick") { const q = qsFor(d.k)[+d.i]; (S.ans[d.k] = S.ans[d.k] || {})[+d.i] = q.type === "mcq" ? +d.v : d.v; if (d.k !== "final") (S.chk[d.k] = S.chk[d.k] || {})[+d.i] = true; setStep(S.step); }
    else if (act === "chkgap") { (S.chk[d.k] = S.chk[d.k] || {})[+d.i] = true; setStep(S.step); }
    else if (act === "showtr") { S.showTr = true; setStep(3); }
    else if (act === "hidetr") { S.showTr = false; setStep(3); }
    else if (act === "uz") { S.showUz = !S.showUz; setStep(3); }
    else if (act === "hv") { S.hideV = !S.hideV; setStep(4); }
    else if (act === "retry") { S.ans.final = {}; S.result = null; setStep(5); }
    else if (act === "submit") {
      const l = S.lesson, qs = finalQs(l), a = S.ans.final || {}, wrong = []; let sc = 0;
      qs.forEach((q, i) => right(q, a[i]) ? sc++ : wrong.push(i));
      S.result = { sc, total: qs.length, wrong };
      const prev = saved[l.id], best = !prev || sc / qs.length >= prev.score / prev.total;
      saved[l.id] = { score: best ? sc : prev.score, total: best ? qs.length : prev.total, done: sc / qs.length >= 0.6 || !!(prev && prev.done) };
      persist(); setStep(5);
    }
  });

  root.addEventListener("input", e => {
    const t = e.target;
    if (t.id === "q") { S.q = t.value; renderList(); return; }
    if (t.id === "pseek" && P && !P.err) P.a.currentTime = +t.value;
    if (t.classList.contains("gap")) (S.ans[t.dataset.k] = S.ans[t.dataset.k] || {})[+t.dataset.i] = t.value;
  });
  root.addEventListener("change", e => { if (e.target.id === "topic") { S.topic = e.target.value; renderList(); } });
  root.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.classList.contains("gap")) { const b = e.target.parentElement.querySelector('[data-act="chkgap"]'); if (b) b.click(); }
  });

  browse();
})();
