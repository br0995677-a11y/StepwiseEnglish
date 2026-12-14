/* GRAMMAR PAGE (faqat grammar.html). Ma'lumot: js/grammar/data.js, keyin pre-a1.js
   Havolalar: grammar.html | ?level=A1 | #a1-to-be */
document.addEventListener("DOMContentLoaded", initGrammar);

function initGrammar() {
  const app = document.getElementById("grammarApp");
  if (!app) return;
  if (typeof GRAMMAR_TOPICS === "undefined" || typeof GRAMMAR_LEVELS === "undefined") {
    app.innerHTML = `<p class="g-empty">Ma'lumot yuklanmadi. js/grammar/data.js yo'lini tekshiring.</p>`;
    return;
  }

  const topics = GRAMMAR_TOPICS, levels = GRAMMAR_LEVELS;
  const STORAGE_KEY = "stepwise_grammar_done";
  const isReady = (t) => Array.isArray(t.exercises) && t.exercises.length > 0;
  const levelParam = (new URLSearchParams(location.search).get("level") || "All").toLowerCase();
  const state = { level: levels.find((l) => l.code.toLowerCase() === levelParam)?.code || "All", query: "" };

  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveDone(id, score) {
    const done = loadDone();
    done[id] = Math.max(done[id] || 0, score);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(done)); } catch (e) { }
  }
  function setLevel(code) {
    state.level = code;
    try {
      const url = new URL(location.href);
      if (code === "All") url.searchParams.delete("level");
      else url.searchParams.set("level", code);
      history.replaceState(null, "", url);
    } catch (e) { }
  }

  /* ---------- Talaffuz ---------- */
  const CAN_SPEAK = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let playingBtn = null;
  if (CAN_SPEAK) speechSynthesis.getVoices();

  function stopSpeaking() {
    if (!CAN_SPEAK) return;
    speechSynthesis.cancel();
    playingBtn?.classList.remove("is-playing");
    playingBtn = null;
  }
  function speak(text, lang, btn) {
    if (!CAN_SPEAK || !text) return;
    stopSpeaking();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.85;
    const voices = speechSynthesis.getVoices();
    const norm = (v) => v.lang.replace("_", "-").toLowerCase();
    const voice = voices.find((v) => norm(v) === lang.toLowerCase()) || voices.find((v) => norm(v).startsWith("en"));
    if (voice) u.voice = voice;
    u.onend = u.onerror = () => btn.classList.remove("is-playing");
    btn.classList.add("is-playing");
    playingBtn = btn;
    speechSynthesis.speak(u);
  }

  /* ---------- Javobni tekshirish ---------- */
  const CONTRACTIONS = {
    "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is", "it's": "it is",
    "we're": "we are", "they're": "they are", "that's": "that is", "what's": "what is",
    "there's": "there is", "here's": "here is", "where's": "where is", "who's": "who is",
    "how's": "how is", "isn't": "is not", "aren't": "are not", "wasn't": "was not",
    "weren't": "were not", "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "can't": "can not", "cannot": "can not", "couldn't": "could not", "haven't": "have not",
    "hasn't": "has not", "won't": "will not"
  };
  const normalize = (text) => text.toLowerCase().replace(/[’‘`]/g, "'").trim().split(/\s+/)
    .map((w) => CONTRACTIONS[w.replace(/[.,!?]/g, "")] || w)
    .join(" ").replace(/[.,!?;:]/g, "").replace(/\s+/g, " ").trim();

  /* ---------- Ro'yxat ---------- */
  function renderList() {
    const tabs = [{ code: "All", count: topics.length }].concat(
      levels.map((l) => ({ code: l.code, count: topics.filter((t) => t.level === l.code).length })));
    app.innerHTML = `
      <header><h1>Grammar</h1>
        <p class="g-sub">Darajani tanlang va mavzuni oching: qoida, misollar va tarjima mashqlari.</p></header>
      <div class="g-bar">
        <div class="g-tabs" role="group" aria-label="Daraja">
          ${tabs.map((t) => `<button type="button" class="g-tab" data-level="${esc(t.code)}"
            aria-pressed="${state.level === t.code}">${esc(t.code)}<span class="g-count">${t.count}</span></button>`).join("")}
        </div>
        <input class="g-search" id="grammarSearch" type="search" placeholder="Mavzu qidirish | Search for a topic"
          value="${esc(state.query)}" aria-label="Mavzu qidirish">
      </div>
      <p class="g-summary" id="grammarSummary"></p>
      <div id="grammarResults"></div>`;
    app.querySelectorAll(".g-tab").forEach((b) =>
      b.addEventListener("click", () => { setLevel(b.dataset.level); renderList(); }));
    document.getElementById("grammarSearch").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderResults();
    });
    document.getElementById("grammarResults").addEventListener("click", (e) => {
      const card = e.target.closest(".g-card");
      if (card) location.hash = card.dataset.id;
    });
    renderResults();
  }

  function renderResults() {
    const done = loadDone();
    const q = state.query.trim().toLowerCase();
    let total = 0, ready = 0, completed = 0;
    const sections = levels.filter((l) => state.level === "All" || l.code === state.level).map((l) => {
      const all = topics.filter((t) => t.level === l.code);
      total += all.length;
      ready += all.filter(isReady).length;
      completed += all.filter((t) => done[t.id] !== undefined).length;
      const cards = all.map((t, i) => {
        if (q && !(t.title + " " + t.uz).toLowerCase().includes(q)) return "";
        const status = !isReady(t) ? "Tez orada"
          : done[t.id] !== undefined ? `<span class="g-done">✓ ${done[t.id]}/${t.exercises.length}</span>` : "Boshlash";
        return `<button type="button" class="g-card${isReady(t) ? "" : " g-soon"}" data-id="${esc(t.id)}">
          <span class="g-card-top"><span>${esc(t.level)} · ${i + 1}-mavzu</span><span>${status}</span></span>
          <b>${esc(t.title)}</b><small>${esc(t.uz)}</small></button>`;
      }).join("");
      if (!cards) return "";
      return `<section class="g-level">
        ${state.level === "All" ? `<h2>${esc(l.code)}: ${esc(l.name)}</h2>` : ""}
        ${l.desc ? `<p class="g-sub">${esc(l.desc)}</p>` : ""}
        <div class="g-grid">${cards}</div></section>`;
    }).join("");
    const level = levels.find((l) => l.code === state.level);
    document.getElementById("grammarSummary").textContent =
      `${level ? `${level.code} — ${level.name} · ` : ""}${total} mavzu · ${ready} dars tayyor · ${completed} bajarilgan`;
    document.getElementById("grammarResults").innerHTML =
      sections || `<p class="g-empty">Mavzu topilmadi. Boshqa so'z bilan urinib ko'ring.</p>`;
  }

  /* ---------- Uzun matnni bo'laklarga ajratish (ma'lumot o'zgarmaydi) ---------- */
  const section = (title, body) => `<section><h3>${title}</h3>${body}</section>`;

  // "Sarlavha: matn" -> sarlavha alohida qatorda
  function labelled(text) {
    const m = text.match(/^([^:('‘«]{2,45}):\s*([\s\S]+)$/);
    return m ? `<b>${esc(m[1])}</b><span>${esc(m[2])}</span>` : `<span>${esc(text)}</span>`;
  }
  // "Kirish 1) ... 2) ..." -> raqamli ro'yxat
  function ruleHtml(text) {
    const [intro, ...items] = String(text ?? "").split(/(?:^|\s+)\d{1,2}\)\s+/);
    return (intro.trim() ? `<p>${esc(intro.trim())}</p>` : "") +
      (items.length ? `<ol class="g-rules">${items.map((i) => `<li>${labelled(i.trim())}</li>`).join("")}</ol>` : "");
  }
  // "A || B" -> har bir formula alohida qatorda
  const formulaHtml = (text) => `<ul class="g-formula">${String(text ?? "").split(/\s*\|\|\s*/)
    .map((f) => `<li>${labelled(f)}</li>`).join("")}</ul>`;

  // "a / b" ko'rinishidagi xato va to'g'ri javoblar juft-juft chiqadi
  function mistakeHtml(m) {
    let wrong = String(m.wrong).split(" / "), right = String(m.right).split(" / ");
    if (wrong.length !== right.length) { wrong = [m.wrong]; right = [m.right]; }
    return wrong.map((w, i) => `<div class="g-pair"><p class="g-wrong">✗ ${esc(w)}</p><p class="g-right">✓ ${esc(right[i])}</p></div>`).join("") +
      `<ul class="g-notes">${String(m.note).split(/;\s+/).map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`;
  }

  function exceptionsHtml(t) {
    if (!t.exceptions?.length) return "";
    return section("Istisnolar", t.exceptions.map((x) => `<div class="g-item">
      <b>${esc(x.word)}</b><p class="g-en">${esc(x.sound)}</p><p class="g-uz">${esc(x.note)}</p></div>`).join(""));
  }

  function listenHtml(t) {
    if (!t.listen?.length) return "";
    if (!CAN_SPEAK) return section("Tinglang", `<p class="g-uz">Brauzeringiz ovoz chiqarishni qo'llamaydi. Chrome, Edge yoki Safari'dan foydalaning.</p>`);
    const btn = (gi, ii, lang, label, en) => `<button type="button" class="g-say-btn" data-g="${gi}" data-i="${ii}"
      data-lang="${lang}" aria-label="${label} talaffuzi: ${esc(en)}">${label}</button>`;
    return section("Tinglang va takrorlang", `<p class="g-uz">UK — Britaniya, US — Amerika talaffuzi.</p>` +
      t.listen.map((g, gi) => `<h3>${esc(g.title)}</h3><div class="g-say-grid">${g.items.map((x, ii) => `
        <div class="g-say"><b>${esc(x.en)}</b><span class="g-uz">${esc(x.uz)}</span>
        <span class="g-say-btns">${btn(gi, ii, "en-GB", "UK", x.en)}${btn(gi, ii, "en-US", "US", x.en)}</span></div>`).join("")}</div>`).join(""));
  }

  /* ---------- Mavzu sahifasi: sidebar + 7 bo'lim ---------- */
  const SECTIONS = ["Overview", "Core Rules", "Usage & Context", "Examples", "Common Mistakes", "Practice", "Summary"];
  const SEEN_KEY = "stepwise_grammar_seen";
  function loadSeen() {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || {}; } catch (e) { return {}; }
  }

  function renderTopic(id) {
    const topic = topics.find((t) => t.id === id);
    if (!topic) return renderList();
    if (state.level !== "All" && state.level !== topic.level) setLevel(topic.level);
    const units = topics.filter((t) => t.level === topic.level);
    const unitLinks = units.map((t, i) => `<li><a href="#${esc(t.id)}" ${t.id === id ? 'aria-current="page"' : ""}>${i + 1}. ${esc(t.title)}</a></li>`).join("");
    const back = `<a class="g-back" href="#">← Barcha mavzular</a>`;
    if (!isReady(topic)) {
      app.innerHTML = `${back}<h1>${esc(topic.title)}</h1><p>Bu dars tez orada qo'shiladi.</p>`;
      return;
    }

    const same = units.filter(isReady);
    const pos = same.indexOf(topic);
    const link = (t, label, cls) => t ? `<a class="${cls}" href="#${esc(t.id)}"><small>${label}</small>${esc(t.title)}</a>` : "<span></span>";
    const results = new Array(topic.exercises.length).fill(null);
    const practiced = () => loadDone()[id] !== undefined;
    const seen = new Set(loadSeen()[id] || []);
    const examples = topic.examples || [];

    const tasks = topic.exercises.map((ex, n) => `<div class="g-task" data-task="${n}" ${n ? "hidden" : ""}>
      <p class="g-uz">${ex.options ? "Grammar" : "Translation"} · ${n + 1}/${topic.exercises.length}</p>
      <p class="g-q">${esc(ex.uz || ex.question)}</p>
      ${ex.options
        ? `<div class="g-options">${ex.options.map((o) => `<label><input type="radio" name="q${n}" value="${esc(o)}"> ${esc(o)}</label>`).join("")}</div>`
        : `<input class="g-answer" data-n="${n}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Inglizchasini yozing" aria-label="Javob ${n + 1}">`}
      <div class="g-row"><button type="button" class="g-btn" data-check="${n}">Tekshirish</button>
        ${ex.hint ? `<button type="button" class="g-link" data-hint="${n}">Maslahat</button>` : ""}
        <button type="button" class="g-link" data-show="${n}">Javobni ko'rish</button></div>
      <div id="grammarFb${n}" aria-live="polite"></div></div>`).join("");

    const panels = [
      `<p>${esc(topic.situation)}</p>
       <p class="g-uz">${examples.length} ta misol · ${topic.exercises.length} ta mashq</p>`,
      ruleHtml(topic.rule) + `<h3>Gap tuzilishi</h3>` + formulaHtml(topic.formula),
      `<h3>O'zbek tili bilan farqi</h3><p>${esc(topic.compare)}</p>` + exceptionsHtml(topic),
      `<button type="button" class="g-link" id="grammarTr" aria-pressed="false">Tarjimani yashirish</button>
       <div id="grammarEx">${examples.map((e) => `<div class="g-item"><p class="g-en">${esc(e.en)}</p><p class="g-uz">${esc(e.uz)}</p></div>`).join("")}</div>` + listenHtml(topic),
      mistakeHtml(topic.mistake),
      `<div class="g-dots">${topic.exercises.map((_, n) => `<button type="button" data-q="${n}" aria-label="${n + 1}-mashq" ${n ? "" : 'aria-current="step"'}>${n + 1}</button>`).join("")}</div>${tasks}<p class="g-score" id="grammarScore"></p>`,
      `<h3>Eslab qoling</h3>${formulaHtml(topic.formula)}
       <p class="g-right">✓ ${esc(topic.mistake.right)}</p><p id="grammarStatus"></p>
       <div class="g-nav">${link(same[pos - 1], "Oldingi mavzu", "g-navbtn")}${link(same[pos + 1], "Keyingi mavzu", "g-navbtn g-next")}</div>`
    ];

    app.innerHTML = `<div class="g-work">
      <aside class="g-side"><details id="grammarMenu"><summary>Mundarija</summary>
        ${back}
        <p class="g-side-title">${esc(topic.level)} Grammar</p>
        <nav aria-label="Dars bo'limlari"><ol>${SECTIONS.map((s, i) => `<li><button type="button" data-sec="${i}">${s}<span></span></button></li>`).join("")}</ol></nav>
        <details class="g-units"><summary>Barcha mavzular (${units.length})</summary><ul>${unitLinks}</ul></details>
      </details></aside>
      <article class="g-lesson">
        <header><span class="g-badge">${esc(topic.level)}</span><h1>${esc(topic.title)}</h1><p class="g-uz">${esc(topic.uz)}</p>
          <p class="g-uz" id="grammarPct"></p><progress id="grammarBar" max="${SECTIONS.length}" value="0"></progress></header>
        ${panels.map((p, i) => `<section class="g-panel" data-panel="${i}" hidden><h2>${SECTIONS[i]}</h2>${p}</section>`).join("")}
        <div class="g-step"><button type="button" class="g-link" id="grammarPrev">← Orqaga</button><button type="button" class="g-btn" id="grammarNext">Davom etish</button></div>
      </article></div>`;

    const $ = (s) => app.querySelector(s);
    const on = (sel, ev, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener(ev, (e) => fn(el, e)));
    const menu = $("#grammarMenu");
    const desktop = window.matchMedia("(min-width: 900px)").matches;
    menu.open = desktop;
    let current = 0;

    const progress = () => {
      // Practice faqat barcha mashqlar ko'rib chiqilganda bajarilgan hisoblanadi
      const done = SECTIONS.map((_, i) => (i === 5 ? practiced() : seen.has(i)));
      const count = done.filter(Boolean).length;
      $("#grammarBar").value = count;
      $("#grammarPct").textContent = `${Math.round(count / SECTIONS.length * 100)}% · ${count}/${SECTIONS.length} bo'lim bajarildi`;
      app.querySelectorAll("[data-sec] span").forEach((s, i) => { s.textContent = done[i] ? "✓" : ""; });
      $("#grammarStatus").textContent = count === SECTIONS.length ? "Dars yakunlandi ✓" : "Qolgan: " + SECTIONS.filter((_, i) => !done[i]).join(", ");
    };
    const open = (i) => {
      stopSpeaking();
      current = i;
      seen.add(i);
      const all = loadSeen();
      all[id] = [...seen];
      try { localStorage.setItem(SEEN_KEY, JSON.stringify(all)); } catch (e) { }
      app.querySelectorAll(".g-panel").forEach((p, n) => { p.hidden = n !== i; });
      app.querySelectorAll("[data-sec]").forEach((b, n) => b.toggleAttribute("aria-current", n === i));
      $("#grammarPrev").style.visibility = i ? "visible" : "hidden";
      $("#grammarNext").hidden = i === SECTIONS.length - 1;
      progress();
    };
    const go = (i) => { open(i); if (!desktop) menu.open = false; $(".g-lesson").scrollIntoView(); };

    on("[data-sec]", "click", (b) => go(Number(b.dataset.sec)));
    $("#grammarPrev").addEventListener("click", () => go(current - 1));
    $("#grammarNext").addEventListener("click", () => go(current + 1));
    $("#grammarTr").addEventListener("click", (e) => {
      const hide = $("#grammarEx").classList.toggle("g-hide-tr");
      e.target.setAttribute("aria-pressed", hide);
      e.target.textContent = hide ? "Tarjimani ko'rsatish" : "Tarjimani yashirish";
    });

    const feedback = (n, cls, text) => {
      $("#grammarFb" + n).innerHTML = `<p class="g-fb ${cls}">${esc(text)}</p>`;
    };
    const update = (n) => {
      const dot = $(`[data-q="${n}"]`);
      dot.className = results[n] ? "g-ok" : "g-no";
      if (results.includes(null)) return;
      const correct = results.filter(Boolean).length;
      $("#grammarScore").textContent = `Natija: ${correct}/${results.length}`;
      saveDone(id, correct);
      progress();
    };
    const check = (n) => {
      const ex = topic.exercises[n];
      const value = (ex.options ? $(`input[name="q${n}"]:checked`) : $(`input[data-n="${n}"]`))?.value || "";
      if (!value.trim()) return feedback(n, "g-no", "Avval javob bering.");
      results[n] = ex.answers.some((a) => normalize(a) === normalize(value));
      feedback(n, results[n] ? "g-ok" : "g-no", (results[n] ? "To'g'ri! ✓ " : "Xato. Yana urinib ko'ring. ") + (ex.explain || ""));
      update(n);
    };
    on("[data-check]", "click", (b) => check(Number(b.dataset.check)));
    on("input[data-n]", "keydown", (i, e) => { if (e.key === "Enter") check(Number(i.dataset.n)); });
    on("[data-hint]", "click", (b) => feedback(b.dataset.hint, "g-hint", "Maslahat: " + topic.exercises[b.dataset.hint].hint));
    on("[data-show]", "click", (b) => {
      const n = Number(b.dataset.show), ex = topic.exercises[n];
      if (results[n] === null) results[n] = false;
      feedback(n, "g-hint", `To'g'ri javob: ${ex.answers[0]}. ${ex.explain || ""}`);
      update(n);
    });
    on("[data-q]", "click", (b) => {
      app.querySelectorAll("[data-task]").forEach((t) => { t.hidden = t.dataset.task !== b.dataset.q; });
      app.querySelectorAll("[data-q]").forEach((d) => d.toggleAttribute("aria-current", d === b));
    });
    on(".g-say-btn", "click", (b) => {
      const item = topic.listen[b.dataset.g].items[b.dataset.i];
      speak((b.dataset.lang === "en-US" ? item.sayUS : item.sayUK) || item.say || item.en, b.dataset.lang, b);
    });
    open(0);
  }

  function route() {
    stopSpeaking();
    const id = location.hash.slice(1);
    app.classList.toggle("g-wide", !!id);
    if (id) renderTopic(id); else renderList();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("pagehide", stopSpeaking);
  route();
}
