/* app.js — Speaking: 4 ta bo‘lim bitta sahifada (hash routing: #questions #chunks #grammar #friday).
   Sahifa qayta yuklanmaydi. Kontent data.js dan chiziladi. */
(function () {
  "use strict";
  if (typeof speakingQuestions === "undefined") { console.error("speaking/data.js yuklanmadi"); return; }

  const $ = (s, r = document) => r.querySelector(s);
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hl = t => esc(t).replace(/\*\*(.+?)\*\*/g, "<mark>$1</mark>");
  const norm = t => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/\*\*/g, "").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  const speakable = t => String(t).replace(/\*\*/g, "").replace(/…|\.\.\./g, ", ").replace(/\s*\/\s*/g, ". ");
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I = {
    play: svg('<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M16 9a4 4 0 0 1 0 6"/>'),
    star: svg('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
    chev: svg('<path d="m6 9 6 6 6-6"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    stop: svg('<rect x="6" y="6" width="12" height="12" rx="2"/>')
  };

  /* ---------- sozlama: sahifalar va bo‘limlar ---------- */
  const PAGES = [
    { id: "questions", label: "Questions" },
    { id: "chunks", label: "Chunks" },
    { id: "grammar", label: "Basic Grammar Rules" },
    { id: "friday", label: "With Friday AI" }
  ];
  const SECTIONS = {
    questions: { items: () => speakingQuestions, levels: SPEAKING_LEVELS.questions, ph: "Savol yoki mavzu bo‘yicha qidiring…",
      title: i => i.question, tag: i => (i.part ? i.part + " · " : "") + i.topic },
    chunks: { items: () => speakingChunks, levels: SPEAKING_LEVELS.chunks, ph: "Qolip yoki ma’no bo‘yicha qidiring (masalan: also, yakunlash)…",
      title: i => i.title, tag: i => i.topic },
    grammar: { items: () => speakingGrammar, levels: SPEAKING_LEVELS.grammar, ph: "Zamon yoki qolip bo‘yicha qidiring (masalan: used to)…",
      title: i => i.title, tag: i => i.topic }
  };

  const state = {
    page: "questions", q: {}, topic: {}, savedOnly: {}, open: new Set(), lv: {},
    accent: store.get("sw_sp_accent", "en-US"), saved: new Set(store.get("sw_sp_saved", []))
  };
  const key = (type, id) => type + ":" + id;
  const getLv = k => state.lv[k] || "mid";

  /* ---------- TTS ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.setAttribute("role", "status");
      toastEl.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--text-main);color:var(--bg-page);padding:9px 16px;border-radius:10px;font-size:14px;z-index:50;transition:opacity .25s;opacity:0;pointer-events:none";
      document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => toastEl.style.opacity = 0, 2400);
  }
  function stopSpeech() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    document.querySelectorAll(".sp-play.playing").forEach(b => b.classList.remove("playing"));
  }
  function speak(text, btn, done) {
    if (!("speechSynthesis" in window)) { toast("Brauzeringiz ovozli o‘qishni qo‘llamaydi."); return done && done(); }
    if (btn && btn.classList.contains("playing")) { stopSpeech(); return done && done(); }
    stopSpeech();
    const u = new SpeechSynthesisUtterance(speakable(text));
    u.lang = state.accent; u.rate = 0.92;
    const vs = speechSynthesis.getVoices();
    const v = vs.find(x => x.lang.replace("_", "-") === state.accent) || vs.find(x => x.lang.startsWith("en"));
    if (v) u.voice = v;
    let fin = false; const end = () => { if (fin) return; fin = true; btn && btn.classList.remove("playing"); done && done(); };
    u.onend = u.onerror = end;
    btn && btn.classList.add("playing");
    speechSynthesis.speak(u);
  }

  /* ---------- shell va marshrutlash ---------- */
  const root = $("#speakingApp") || document.body.appendChild(document.createElement("main"));
  root.innerHTML = `<div class="sp" id="spRoot">
    <header class="sp-head"><h1>Speaking</h1>
    <p class="sp-lead">Savolga javob bering, qoliplarni yodlang, grammatikani tayyor konstruksiyalar bilan mustahkamlang yoki Friday bilan mashq qiling.</p></header>
    <nav class="sp-tabs" id="spTabs" aria-label="Speaking bo‘limlari"></nav><div id="spView"></div></div>`;

  function route() {
    const id = location.hash.replace("#", "");
    state.page = PAGES.some(p => p.id === id) ? id : "questions";
    stopSpeech(); stopRec();
    $("#spTabs").innerHTML = PAGES.map(p => `<a class="sp-tab" href="#${p.id}"${p.id === state.page ? ' aria-current="page"' : ""}>${p.label}</a>`).join("");
    state.page === "friday" ? renderFriday() : renderListPage(state.page);
  }
  window.addEventListener("hashchange", route);

  /* ---------- ro‘yxat sahifalari: Questions / Chunks / Grammar ---------- */
  const textCache = new WeakMap();
  function collect(o, out) { if (typeof o === "string") out.push(o); else if (o && typeof o === "object") Object.values(o).forEach(v => collect(v, out)); return out; }
  const searchText = i => { if (!textCache.has(i)) textCache.set(i, norm(collect(i, []).join(" "))); return textCache.get(i); };
  function topicsOf(type) { const m = new Map(); SECTIONS[type].items().forEach(i => m.set(i.topic, (m.get(i.topic) || 0) + 1)); return [...m]; }

  function renderListPage(type) {
    const S = SECTIONS[type];
    $("#spView").innerHTML = `
      <div class="sp-toolbar">
        <label class="sp-search">${I.search}<input type="search" id="spSearch" placeholder="${esc(S.ph)}" value="${esc(state.q[type] || "")}" aria-label="Qidirish"></label>
        <button class="sp-btn" type="button" id="spSavedOnly" aria-pressed="${!!state.savedOnly[type]}"></button>
        <select class="sp-select" id="spAccent" aria-label="Talaffuz"><option value="en-US">US accent</option><option value="en-GB">UK accent</option></select>
      </div>
      <div class="sp-chips" id="spChips" role="group" aria-label="Mavzular"></div>
      <p class="sp-count" id="spCount"></p><div id="spList"></div>`;
    $("#spAccent").value = state.accent;
    renderChips(type); renderList(type);
  }
  function savedN(type) { return [...state.saved].filter(k => k.startsWith(type + ":")).length; }
  function renderChips(type) {
    const cur = state.topic[type] || "all", total = SECTIONS[type].items().length;
    $("#spChips").innerHTML = [["all", total]].concat(topicsOf(type)).map(([t, n]) =>
      `<button class="sp-chip" type="button" data-topic="${esc(t)}" aria-pressed="${cur === t}">${t === "all" ? "Barchasi" : esc(t)}<small>${n}</small></button>`).join("");
    $("#spSavedOnly").textContent = "Saqlangan (" + savedN(type) + ")";
    $("#spSavedOnly").setAttribute("aria-pressed", !!state.savedOnly[type]);
  }
  function filtered(type) {
    const words = norm(state.q[type] || "").split(" ").filter(Boolean), tp = state.topic[type] || "all";
    return SECTIONS[type].items().filter(i =>
      (tp === "all" || i.topic === tp) &&
      (!state.savedOnly[type] || state.saved.has(key(type, i.id))) &&
      words.every(w => searchText(i).includes(w)));
  }
  function renderList(type) {
    const items = filtered(type), tp = state.topic[type] || "all";
    $("#spCount").textContent = items.length + " ta karta" + (state.q[type] ? " · “" + state.q[type] + "”" : "");
    let html = "";
    if (!items.length) {
      html = `<div class="sp-empty">${state.savedOnly[type] ? "Saqlangan karta yo‘q. Karta yonidagi yulduzchani bosing." : "Hech narsa topilmadi. Boshqa so‘z yoki mavzuni sinab ko‘ring."}</div>`;
    } else if (tp === "all") {
      const seen = [];
      items.forEach(i => { if (!seen.includes(i.topic)) seen.push(i.topic); });
      html = seen.map(t => `<h2 class="sp-group">${esc(t)}</h2>${SPEAKING_TOPIC_UZ[t] ? `<p class="sp-group-sub">${esc(SPEAKING_TOPIC_UZ[t])}</p>` : ""}` +
        items.filter(i => i.topic === t).map(i => cardHtml(type, i)).join("")).join("");
    } else html = items.map(i => cardHtml(type, i)).join("");
    $("#spList").innerHTML = html;
  }

  /* ---------- karta (yopiq → bosilganda ochiladi) ---------- */
  function play(text, label, ghost) { return `<button class="sp-play${ghost ? " ghost" : ""}" type="button" data-say="${esc(text)}">${I.play}${esc(label)}</button>`; }
  function bodyHtml(type, item, lv) {
    const d = item.levels[lv];
    if (!d) return '<p class="sp-uz">Bu daraja uchun kontent hali qo‘shilmagan.</p>';
    if (type === "questions") return `<p class="sp-en">${hl(d.en)}</p><p class="sp-uz">${esc(d.uz)}</p>
      <div class="sp-note"><b>Upgrade Analysis</b>${esc(d.analysis)}</div>${play(d.en, "Javobni tinglash")}`;
    if (type === "chunks") return `<p class="sp-big">${esc(d.pattern)}</p><p class="sp-uz">${esc(d.uz)}</p>
      <div class="sp-eg"><p class="sp-en" style="margin:0">${hl(d.example)}</p><p class="sp-uz">${esc(d.exampleUz)}</p></div>
      ${play(d.pattern, "Qolip", true)}${play(d.example, "Misol")}`;
    return `<span class="sp-formula">${esc(d.formula)}</span><p class="sp-tag">${esc(d.tense)}</p>
      <div class="sp-eg"><p class="sp-en" style="margin:0">${hl(d.example)}</p><p class="sp-uz">${esc(d.exampleUz)}</p></div>
      <div class="sp-note"><b>Coach Feedback / Common Mistake</b>${esc(d.coach)}</div>${play(d.example, "Misolni tinglash")}`;
  }
  function cardHtml(type, item) {
    const k = key(type, item.id), S = SECTIONS[type], lv = getLv(k), open = state.open.has(k), sv = state.saved.has(k);
    return `<article class="sp-card${open ? " is-open" : ""}" data-key="${esc(k)}" data-type="${type}" data-id="${esc(item.id)}">
      <div class="sp-card-h">
        <button class="sp-toggle" type="button" aria-expanded="${open}"><span class="sp-card-t"><span class="sp-topic">${esc(S.tag(item))}</span><span class="sp-title">${esc(S.title(item))}</span></span><span class="sp-chev">${I.chev}</span></button>
        <button class="sp-save" type="button" aria-pressed="${sv}" aria-label="${sv ? "Saqlangandan olib tashlash" : "Saqlash"}" title="Saqlash">${I.star}</button>
      </div>
      <div class="sp-collapse"><div class="sp-collapse-in"><div class="sp-card-b">
        <div class="sp-pills" role="tablist" aria-label="Daraja">${Object.keys(S.levels).map(l => `<button class="sp-pill" type="button" role="tab" data-lv="${l}" aria-selected="${l === lv}">${esc(S.levels[l])}</button>`).join("")}</div>
        <div class="sp-body">${bodyHtml(type, item, lv)}</div>
      </div></div></div></article>`;
  }

  /* ---------- With Friday AI (backend’siz, lokal mashq hamsuhbati) ---------- */
  const F = { topic: "all", q: null, help: 0, rec: null };
  const LVRANK = { low: 0, mid: 1, high: 2 };
  const LVL = SPEAKING_LEVELS.chunks;
  const GR = [
    [/\bI am agree\b/i, "“Agree” o‘zi fe’l: “am” kerak emas.", () => "I agree"],
    [/\b(he|she|it) (don't|do not)\b/i, "he/she/it bilan “doesn't” ishlating.", (x, a) => a + " doesn't"],
    [/\b(he|she|it) (have|go|want|like|need|work|live)\b/i, "he/she/it dan keyin fe’lga -s qo‘shiladi.", (x, a, v) => a + " " + ({ have: "has", go: "goes" }[v.toLowerCase()] || v + "s")],
    [/\b(they|we|you) is\b/i, "they/we/you bilan “are” ishlating.", (x, a) => a + " are"],
    [/\bI is\b/, "I bilan “am” ishlating.", () => "I am"],
    [/\bdepend of\b/i, "To‘g‘risi: depend on.", () => "depend on"],
    [/\binterested on\b/i, "To‘g‘risi: interested in.", () => "interested in"],
    [/\blisten music\b/i, "To‘g‘risi: listen to music.", () => "listen to music"],
    [/\bdiscuss about\b/i, "“Discuss” dan keyin predlog kerak emas.", () => "discuss"],
    [/\bmore (better|easier|bigger|cheaper)\b/i, "-er shakli bilan “more” ishlatilmaydi.", (x, a) => a],
    [/\b(yesterday|last (?:week|year|night|month))\b([^.?!]*?)\b(go|eat|see|buy|have|take|make)\b/i, "Tugagan vaqt bilan Past Simple kerak.", (x, a, b, v) => a + b + ({ go: "went", eat: "ate", see: "saw", buy: "bought", have: "had", take: "took", make: "made" }[v.toLowerCase()])]
  ];
  let bank = null;
  function buildBank() {
    if (bank) return bank; bank = [];
    speakingChunks.forEach(c => Object.keys(c.levels).forEach(lv => c.levels[lv].pattern.split("/").forEach(p => {
      const core = norm(p.replace(/…|\.\.\./g, " "));
      if (core.split(" ").length >= 2) bank.push({ core, lv, label: p.replace(/…|\.\.\./g, "").trim(), item: c });
    })));
    speakingQuestions.forEach(q => ["mid", "high"].forEach(lv => q.levels[lv] && [...q.levels[lv].en.matchAll(/\*\*(.+?)\*\*/g)].forEach(m => {
      const core = norm(m[1]); if (core.split(" ").length >= 2) bank.push({ core, lv, label: m[1], item: null });
    })));
    return bank;
  }
  function pickQ() {
    const pool = speakingQuestions.filter(q => F.topic === "all" || q.topic === F.topic);
    if (!pool.length) return null;
    let c; do { c = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && F.q && c.id === F.q.id);
    return c;
  }
  function renderFriday() {
    if (!F.q) F.q = pickQ();
    const tops = topicsOf("questions");
    $("#spView").innerHTML = `
      <div class="sp-toolbar"><div class="sp-chips" id="frTopics" style="flex:1;margin:0">${[["all", speakingQuestions.length]].concat(tops).map(([t, n]) =>
        `<button class="sp-chip" type="button" data-frtopic="${esc(t)}" aria-pressed="${F.topic === t}">${t === "all" ? "Random" : esc(t)}<small>${n}</small></button>`).join("")}</div>
        <select class="sp-select" id="spAccent" aria-label="Talaffuz"><option value="en-US">US accent</option><option value="en-GB">UK accent</option></select></div>
      <section class="sp-fr-card">
        <div class="sp-fr-status" id="frStatus"><span class="sp-dot"></span><span id="frSt">Tayyor</span></div>
        <p class="sp-fr-who">Friday</p>
        <p class="sp-fr-q" id="frQ"></p>
        <div id="frErr"></div><div id="frHint"></div>
        <div class="sp-fr-ctl">
          <button class="sp-mic" id="frMic" type="button" aria-label="Gapirish">${I.mic}</button>
          <button class="sp-btn" id="frStop" type="button" hidden>${I.stop} To‘xtatish</button>
          <button class="sp-btn" data-fr="ask" type="button">Savolni tinglash</button>
          <button class="sp-btn" data-fr="help" type="button">Yordam</button>
          <button class="sp-btn" data-fr="next" type="button">Keyingi savol</button>
        </div>
        <form class="sp-fr-form" id="frForm"><input id="frInput" placeholder="Yoki javobingizni shu yerga yozing…" autocomplete="off" aria-label="Javob"><button class="sp-btn sp-pri" type="submit">Yuborish</button></form>
        <p class="sp-live" id="frLive"></p>
      </section><div id="frOut"></div>`;
    $("#spAccent").value = state.accent;
    paintQ(); setSt("idle");
  }
  function paintQ() {
    const q = $("#frQ"); if (!q) return;
    q.textContent = F.q ? F.q.question : "Hozircha savol yo‘q. data.js dagi speakingQuestions ga savol qo‘shing.";
    $("#frHint").innerHTML = ""; $("#frErr").innerHTML = ""; $("#frOut").innerHTML = ""; F.help = 0;
  }
  function setSt(s) {
    const el = $("#frStatus"); if (!el) return;
    el.className = "sp-fr-status st-" + s;
    $("#frSt").textContent = { idle: "Tayyor", listening: "Tinglayapman… gapiring", thinking: "Tahlil qilinmoqda…", speaking: "Friday gapirmoqda" }[s];
    $("#frStop").hidden = s !== "speaking"; $("#frMic").classList.toggle("rec", s === "listening");
  }
  function frSpeak(text) { setSt("speaking"); speak(text, null, () => setSt("idle")); }

  const REC_ERR = {
    "not-allowed": "Mikrofonga ruxsat berilmagan. Brauzer manzil satridagi qulf belgisi orqali ruxsat bering.",
    "service-not-allowed": "Mikrofonga ruxsat berilmagan. Brauzer sozlamalarini tekshiring.",
    "audio-capture": "Mikrofon topilmadi. Qurilmani ulang yoki boshqa mikrofonni tanlang.",
    "network": "Tarmoq uzildi. Internetni tekshirib, qayta urinib ko‘ring.",
    "no-speech": "Ovoz eshitilmadi. Mikrofonga yaqinroq gapiring va shovqinni kamaytiring.",
    "empty": "Matn aniqlanmadi. Qayta urinib ko‘ring yoki pastdagi maydonga yozing.",
    "unsupported": "Brauzeringiz nutqni aniqlashni qo‘llamaydi (Chrome yoki Edge tavsiya etiladi). Javobni pastdagi maydonga yozing."
  };
  function frErr(code) {
    const b = $("#frErr"); if (!b) return;
    b.innerHTML = `<div class="sp-err"><span>${esc(REC_ERR[code] || "Xatolik: " + code)}</span>${code === "unsupported" ? "" : '<button class="sp-btn sp-pri" type="button" data-fr="retry">Qayta urinish</button>'}</div>`;
    setSt("idle");
  }
  function stopRec() { try { F.rec && F.rec.abort(); } catch (e) {} F.rec = null; }
  function listen() {
    if (F.rec) { try { F.rec.stop(); } catch (e) {} return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return frErr("unsupported");
    stopSpeech(); $("#frErr").innerHTML = "";
    let fin = "", code = ""; const r = new SR(); F.rec = r;
    r.lang = state.accent; r.interimResults = true;
    r.onstart = () => setSt("listening");
    r.onresult = e => { let i = ""; fin = ""; for (const x of e.results) { x.isFinal ? fin += x[0].transcript : i += x[0].transcript; } const l = $("#frLive"); if (l) l.textContent = fin + i; };
    r.onerror = e => { code = e.error; };
    r.onend = () => {
      if (F.rec !== r) return; F.rec = null;
      const l = $("#frLive"); if (l) l.textContent = "";
      if (code && code !== "aborted") frErr(code); else if (fin.trim()) answer(fin.trim()); else if (!code) frErr("empty"); else setSt("idle");
    };
    try { r.start(); } catch (e) { F.rec = null; frErr("audio-capture"); }
  }

  function analyse(text) {
    const t = text.replace(/[’‘]/g, "'"), n = " " + norm(t) + " ", words = norm(t).split(" ").filter(Boolean).length;
    const hits = [], seen = new Set();
    buildBank().forEach(b => { if (!seen.has(b.core) && n.includes(" " + b.core + " ")) { seen.add(b.core); hits.push(b); } });
    const errs = []; let cur = t;
    GR.forEach(([r, m, f]) => { const x = cur.match(r); if (x) { errs.push({ from: x[0], to: f(...x), m }); cur = cur.replace(r, f(...x)); } });
    return { words, hits, errs };
  }
  function upgrades(hits) {
    const out = [], used = new Set();
    hits.filter(h => h.item && h.lv === "low").forEach(h => { const d = h.item.levels.mid; if (d && !used.has(h.item.id)) { used.add(h.item.id); out.push({ from: h.label, d }); } });
    if (!out.length) speakingChunks.filter(c => !hits.some(h => h.item === c)).slice(0, 2).forEach(c => c.levels.mid && out.push({ from: null, d: c.levels.mid, topic: c.topic }));
    return out.slice(0, 2);
  }
  function answer(text) {
    setSt("thinking");
    setTimeout(() => {
      const out = $("#frOut"); if (!out) return;
      const a = analyse(text), top = a.hits.reduce((m, h) => Math.max(m, LVRANK[h.lv]), -1);
      const topTxt = top < 0 ? null : LVL[["low", "mid", "high"][top]];
      const ups = upgrades(a.hits), q = F.q;
      out.innerHTML = `<section class="sp-fr-card sp-fb">
        <p class="sp-fr-who">Friday feedback</p>
        <p class="sp-en" style="font-size:1rem;margin:0 0 8px">“${esc(text)}”</p>
        <p class="sp-uz" style="margin-bottom:4px">${a.words} ta so‘z${a.words < 20 ? ". Javob qisqa: sabab va bitta misol qo‘shing." : ". Uzunlik yaxshi."}${topTxt ? " Ishlatilgan eng yuqori qolip darajasi: <b>" + esc(topTxt) + "</b>." : ""}</p>
        <h3>Ishlatilgan qoliplar</h3>
        ${a.hits.length ? a.hits.map(h => `<span class="sp-chipf">${esc(h.label)} · ${esc(LVL[h.lv])}</span>`).join("") : '<p class="sp-uz">Hali qolip ishlatilmadi. Pastdagi takliflardan birini sinab ko‘ring.</p>'}
        <h3>Grammatika</h3>
        ${a.errs.length ? a.errs.map(e => `<p><span class="sp-bad">${esc(e.from)}</span> → <span class="sp-good">${esc(e.to)}</span><br><span class="sp-uz">${esc(e.m)}</span></p>`).join("") : '<p class="sp-uz">Tanish xatolar topilmadi. (Tekshiruv faqat keng tarqalgan xatolarni qidiradi.)</p>'}
        <h3>Upgrade: buni sinab ko‘ring</h3>
        ${ups.map(u => `<div class="sp-eg"><p><b>${esc(u.d.pattern)}</b> <span class="sp-uz">— ${esc(u.d.uz)}</span></p><p class="sp-uz" style="margin:2px 0 6px">${u.from ? "“" + esc(u.from) + "” o‘rniga. " : esc(u.topic) + ". "}Misol: ${esc(u.d.example)}</p>${play(u.d.example, "Tinglash", true)}</div>`).join("") || '<p class="sp-uz">Ajoyib, yangi taklif yo‘q.</p>'}
        <div class="sp-row"><button class="sp-btn sp-pri" data-fr="again" type="button">Qayta aytish</button><button class="sp-btn" data-fr="next" type="button">Keyingi savol</button>${q && q.levels ? '<button class="sp-btn" data-fr="model" type="button" aria-pressed="false">Namuna javoblar</button>' : ""}</div>
        <div id="frModel"></div></section>`;
      setSt("idle"); out.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 600);
  }
  function frAction(a) {
    if (a === "retry") return listen();
    if (a === "ask") return F.q && frSpeak(F.q.question);
    if (a === "next") { F.q = pickQ(); paintQ(); $("#frLive").textContent = ""; return F.q && frSpeak(F.q.question); }
    if (a === "again") { $("#frOut").innerHTML = ""; $("#frInput").value = ""; return window.scrollTo({ top: $("#frQ").getBoundingClientRect().top + scrollY - 120, behavior: "smooth" }); }
    if (a === "help" && F.q) {
      F.help = Math.min(F.help + 1, 2);
      const ph = [...(F.q.levels.mid ? F.q.levels.mid.en : "").matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]).slice(0, 3);
      const st = speakingChunks.find(c => norm(c.topic) === "starting");
      $("#frHint").innerHTML = `<div class="sp-hint"><b>Kalit iboralar:</b> ${ph.map(p => `<span class="sp-chipf">${esc(p)}</span>`).join("")}` +
        (F.help >= 2 && st ? `<br><b>Boshlash uchun:</b> ${esc(st.levels.mid.pattern)}` : '<br><span class="sp-uz">Yana yordam kerak bo‘lsa, «Yordam» ni qayta bosing.</span>') + "</div>";
    }
    if (a === "model" && F.q) {
      const box = $("#frModel"), btn = $('[data-fr="model"]'), on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", on);
      box.innerHTML = on ? ["mid", "high"].map(l => F.q.levels[l] ? `<div class="sp-eg"><p class="sp-uz" style="margin:0 0 2px"><b>${esc(SPEAKING_LEVELS.questions[l])}</b></p><p class="sp-en" style="margin:0">${hl(F.q.levels[l].en)}</p>${play(F.q.levels[l].en, "Tinglash", true)}</div>` : "").join("") : "";
    }
  }

  /* ---------- hodisalar ---------- */
  document.addEventListener("click", e => {
    if (!e.target.closest("#spRoot")) return;
    const t = e.target; let el;
    if ((el = t.closest("[data-topic]"))) { const p = state.page; state.topic[p] = el.dataset.topic; renderChips(p); return renderList(p); }
    if ((el = t.closest("#spSavedOnly"))) { const p = state.page; state.savedOnly[p] = !state.savedOnly[p]; renderChips(p); return renderList(p); }
    if ((el = t.closest("[data-frtopic]"))) { F.topic = el.dataset.frtopic; F.q = pickQ(); return renderFriday(); }
    if ((el = t.closest("[data-fr]"))) return frAction(el.dataset.fr);
    if (t.closest("#frMic")) return listen();
    if (t.closest("#frStop")) { stopSpeech(); return setSt("idle"); }
    if ((el = t.closest(".sp-play"))) return speak(el.dataset.say, el);
    const card = t.closest(".sp-card"); if (!card) return;
    const type = card.dataset.type, k = card.dataset.key, item = SECTIONS[type].items().find(i => i.id === card.dataset.id);
    if (t.closest(".sp-toggle")) {                       // kartani ochish / yopish
      const open = !card.classList.contains("is-open");
      card.classList.toggle("is-open", open); card.querySelector(".sp-toggle").setAttribute("aria-expanded", open);
      open ? state.open.add(k) : state.open.delete(k); return;
    }
    if ((el = t.closest(".sp-pill"))) {                  // daraja: faqat shu karta ichidagi kontent almashadi
      const lv = el.dataset.lv; if (lv === getLv(k)) return;
      state.lv[k] = lv; stopSpeech();
      card.querySelectorAll(".sp-pill").forEach(p => p.setAttribute("aria-selected", p === el));
      const b = card.querySelector(".sp-body"); b.classList.add("out");
      setTimeout(() => { b.innerHTML = bodyHtml(type, item, lv); b.classList.remove("out"); }, 140); return;
    }
    if ((el = t.closest(".sp-save"))) {
      const on = !state.saved.has(k); on ? state.saved.add(k) : state.saved.delete(k); store.set("sw_sp_saved", [...state.saved]);
      toast(on ? "Saqlangan kartalarga qo‘shildi" : "Saqlanganlardan olib tashlandi");
      if (state.savedOnly[type] && !on) renderList(type); else el.setAttribute("aria-pressed", on);
      renderChips(type);
    }
  });
  document.addEventListener("input", e => { if (e.target.id === "spSearch") { state.q[state.page] = e.target.value; renderList(state.page); } });
  document.addEventListener("change", e => { if (e.target.id === "spAccent") { state.accent = e.target.value; store.set("sw_sp_accent", state.accent); stopSpeech(); } });
  document.addEventListener("submit", e => {
    if (e.target.id !== "frForm") return; e.preventDefault();
    const i = $("#frInput"), v = i.value.trim(); if (v) { stopSpeech(); i.value = ""; $("#frErr").innerHTML = ""; answer(v); }
  });
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};

  route();
})();
