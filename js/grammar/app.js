/* =====================================================================
   GRAMMAR PAGE (faqat grammar.html uchun)
   Ma'lumot: js/grammar/data.js (GRAMMAR_LEVELS, GRAMMAR_TOPICS)
             js/grammar/pre-a1.js (Pre-A1 darajasi, data.js dan KEYIN ulanadi)

   Havolalar:
     grammar.html               — barcha darajalar
     grammar.html?level=Pre-A1  — Pre-A1 tanlangan holda
     grammar.html?level=A1      — A1 tanlangan holda (navbar dropdown uchun)
     grammar.html#a1-to-be      — to'g'ridan-to'g'ri mavzuga

   Mavzu obyektidagi ixtiyoriy maydonlar:
     exceptions   — [{ word, sound, note }]        «Istisnolar» bo'limi
     listen       — [{ title, items: [...] }]      UK / US tinglash kartochkalari
     exerciseTitle— mashq sarlavhasini o'zgartirish
   Daraja obyektidagi ixtiyoriy maydon:
     desc         — daraja haqida qisqa izoh
   ===================================================================== */
document.addEventListener("DOMContentLoaded", initGrammar);

function initGrammar() {
  const app = document.getElementById("grammarApp");
  if (!app) return;

  if (typeof GRAMMAR_TOPICS === "undefined" || typeof GRAMMAR_LEVELS === "undefined") {
    app.innerHTML = `<p class="g-empty">Ma'lumot yuklanmadi. js/grammar/data.js yo'lini tekshiring.</p>`;
    return;
  }

  const topics = GRAMMAR_TOPICS;
  const levels = GRAMMAR_LEVELS;
  const STORAGE_KEY = "stepwise_grammar_done";
  const isReady = (t) => Array.isArray(t.exercises) && t.exercises.length > 0;

  const levelParam = new URLSearchParams(location.search).get("level") || "All";
  const state = {
    level: (levels.find((l) => l.code.toLowerCase() === levelParam.toLowerCase()) || {}).code || "All",
    query: ""
  };

  /* ---------- Yordamchilar ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]
  ));

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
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

  /* ---------- Talaffuz (UK / US) ----------
     Brauzerning o'z ovozlari (Web Speech API) ishlatiladi: server yoki
     audio fayl kerak emas. Ovoz sifati va mavjud aksentlar qurilmaga bog'liq. */
  const CAN_SPEAK = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let playingBtn = null;

  if (CAN_SPEAK) speechSynthesis.getVoices(); // ba'zi brauzerlarda ovozlar oldindan yuklanishi kerak

  function pickVoice(lang) {
    const voices = speechSynthesis.getVoices();
    const norm = (v) => v.lang.replace("_", "-").toLowerCase();
    const want = lang.toLowerCase();
    return voices.find((v) => norm(v) === want)
      || voices.find((v) => norm(v).startsWith("en"));
  }

  function speak(text, lang, btn) {
    if (!CAN_SPEAK || !text) return;
    speechSynthesis.cancel();
    if (playingBtn) playingBtn.classList.remove("is-playing");

    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.85; // o'rganuvchilar uchun sal sekinroq
    const voice = pickVoice(lang);
    if (voice) u.voice = voice;

    const stop = () => { if (btn) btn.classList.remove("is-playing"); };
    u.onend = stop;
    u.onerror = stop;

    if (btn) { btn.classList.add("is-playing"); playingBtn = btn; }
    speechSynthesis.speak(u);
  }

  function stopSpeaking() {
    if (!CAN_SPEAK) return;
    speechSynthesis.cancel();
    if (playingBtn) { playingBtn.classList.remove("is-playing"); playingBtn = null; }
  }

  /* ---------- Javobni tekshirish ----------
     Qisqartmalar ochiladi (I'm = I am); katta-kichik harf va
     tinish belgilari e'tiborga olinmaydi. */
  const CONTRACTIONS = {
    "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
    "it's": "it is", "we're": "we are", "they're": "they are",
    "that's": "that is", "what's": "what is", "there's": "there is",
    "here's": "here is", "where's": "where is", "who's": "who is", "how's": "how is",
    "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not",
    "don't": "do not", "doesn't": "does not", "didn't": "did not",
    "can't": "can not", "cannot": "can not", "couldn't": "could not",
    "haven't": "have not", "hasn't": "has not", "won't": "will not"
  };

  function normalize(text) {
    const words = text.toLowerCase().replace(/[’‘`]/g, "'").trim().split(/\s+/);
    return words
      .map((w) => CONTRACTIONS[w.replace(/[.,!?]/g, "")] || w)
      .join(" ")
      .replace(/[.,!?;:]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isCorrect(input, answers) {
    const n = normalize(input);
    return n.length > 0 && answers.some((a) => normalize(a) === n);
  }

  /* ---------- 1) Ro'yxat: daraja tugmalari + kartochkalar ---------- */
  function renderList() {
    const tabs = [{ code: "All", count: topics.length }]
      .concat(levels.map((l) => ({ code: l.code, count: topics.filter((t) => t.level === l.code).length })));

    app.innerHTML = `
      <header class="g-head">
        <h1>Grammar</h1>
        <p class="g-sub">Darajani tanlang va mavzuni oching: qoida, misollar va tarjima mashqlari.</p>
      </header>
      <div class="g-bar">
        <div class="g-tabs" role="group" aria-label="Daraja">
          ${tabs.map((t) => `
            <button type="button" class="g-tab" data-level="${esc(t.code)}" aria-pressed="${state.level === t.code}">
              ${esc(t.code)}<span class="g-count">${t.count}</span>
            </button>`).join("")}
        </div>
        <input class="g-search" id="grammarSearch" type="search"
               placeholder="Mavzu qidirish | Search for a topic"
               value="${esc(state.query)}" aria-label="Mavzu qidirish">
      </div>
      <p class="g-summary" id="grammarSummary"></p>
      <div id="grammarResults"></div>`;

    app.querySelectorAll(".g-tab").forEach((btn) => {
      btn.addEventListener("click", () => { setLevel(btn.dataset.level); renderList(); });
    });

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

  function cardHtml(t, n, done) {
    const ready = isReady(t);
    const status = !ready
      ? "Tez orada"
      : done[t.id] !== undefined
        ? `<span class="g-done">✓ ${done[t.id]}/${t.exercises.length}</span>`
        : "Boshlash";
    return `
      <button type="button" class="g-card${ready ? "" : " g-soon"}" data-id="${esc(t.id)}">
        <span class="g-card-top">
          <span class="g-num">${esc(t.level)} · ${String(n).padStart(2, "0")}</span>
          <span class="g-status">${status}</span>
        </span>
        <b>${esc(t.title)}</b>
        <small>${esc(t.uz)}</small>
      </button>`;
  }

  function renderResults() {
    const done = loadDone();
    const q = state.query.trim().toLowerCase();
    const visible = levels.filter((l) => state.level === "All" || l.code === state.level);
    let total = 0, ready = 0, completed = 0;

    const sections = visible.map((l) => {
      const all = topics.filter((t) => t.level === l.code);
      total += all.length;
      ready += all.filter(isReady).length;
      completed += all.filter((t) => done[t.id] !== undefined).length;

      const list = all
        .map((t, i) => ({ t, n: i + 1 }))
        .filter(({ t }) => !q || (t.title + " " + t.uz).toLowerCase().includes(q));
      if (!list.length) return "";

      return `
        <section class="g-level">
          ${state.level === "All"
          ? `<h2 class="g-level-title">${esc(l.code)} — ${esc(l.name)}<span>${all.length} mavzu</span></h2>`
          : ""}
          ${l.desc ? `<p class="g-level-desc">${esc(l.desc)}</p>` : ""}
          <div class="g-grid">${list.map(({ t, n }) => cardHtml(t, n, done)).join("")}</div>
        </section>`;
    }).join("");

    const level = levels.find((l) => l.code === state.level);
    document.getElementById("grammarSummary").textContent =
      `${level ? `${level.code} — ${level.name} · ` : ""}${total} mavzu · ${ready} dars tayyor · ${completed} bajarilgan`;

    document.getElementById("grammarResults").innerHTML =
      sections || `<p class="g-empty">Mavzu topilmadi. Boshqa so'z bilan urinib ko'ring.</p>`;
  }

  /* ---------- 2) Bitta mavzu sahifasi ---------- */

  // Istisnolar bo'limi (exceptions maydoni bo'lsa)
  function exceptionsHtml(topic) {
    if (!Array.isArray(topic.exceptions) || !topic.exceptions.length) return "";
    return `
      <div class="g-sec">
        <h2>Istisnolar</h2>
        ${topic.exceptions.map((x) => `
          <div class="g-ex">
            <span><b>${esc(x.word)}</b><br><span class="g-uz">${esc(x.sound)}</span></span>
            <span class="g-uz">${esc(x.note)}</span>
          </div>`).join("")}
      </div>`;
  }

  // Tinglash bo'limi (listen maydoni bo'lsa): har bir kartochkada UK va US tugmasi
  function listenHtml(topic) {
    if (!Array.isArray(topic.listen) || !topic.listen.length) return "";
    if (!CAN_SPEAK) {
      return `<div class="g-sec"><h2>Tinglang</h2>
        <p class="g-listen-note">Brauzeringiz ovoz chiqarishni qo'llamaydi. Chrome, Edge yoki Safari'dan foydalaning.</p></div>`;
    }
    const groups = topic.listen.map((g, gi) => `
      <div class="g-listen-group">
        <h3>${esc(g.title)}</h3>
        <div class="g-say-grid">
          ${g.items.map((item, ii) => `
            <div class="g-say">
              <span class="g-say-en">${esc(item.en)}</span>
              <span class="g-say-uz">${esc(item.uz || "")}</span>
              <span class="g-say-btns">
                <button type="button" class="g-say-btn" data-g="${gi}" data-i="${ii}" data-lang="en-GB"
                        aria-label="Britaniya talaffuzi: ${esc(item.en)}">UK</button>
                <button type="button" class="g-say-btn" data-g="${gi}" data-i="${ii}" data-lang="en-US"
                        aria-label="Amerika talaffuzi: ${esc(item.en)}">US</button>
              </span>
            </div>`).join("")}
        </div>
      </div>`).join("");

    return `
      <div class="g-sec">
        <h2>Tinglang va takrorlang</h2>
        <p class="g-listen-note">UK — Britaniya, US — Amerika talaffuzi. Ovoz sifati qurilmangiz va brauzeringizga bog'liq.</p>
        ${groups}
      </div>`;
  }

  function renderTopic(id) {
    const index = topics.findIndex((t) => t.id === id);
    const topic = topics[index];
    if (!topic) { renderList(); return; }

    // Orqaga qaytganda shu darajaning o'zi ochilsin
    if (state.level !== "All" && state.level !== topic.level) setLevel(topic.level);

    const backBtn = `<button type="button" class="g-back" id="grammarBack">← ${state.level === "All" ? "Barcha mavzular" : state.level + " mavzulari"}</button>`;
    const goBack = () => { location.hash = ""; };

    if (!isReady(topic)) {
      app.innerHTML = `${backBtn}<div class="g-sec"><h2>${esc(topic.title)}</h2><p>Bu dars tez orada qo'shiladi.</p></div>`;
      document.getElementById("grammarBack").addEventListener("click", goBack);
      return;
    }

    const sameLevel = topics.filter((t) => t.level === topic.level && isReady(t));
    const pos = sameLevel.findIndex((t) => t.id === topic.id);
    const prev = sameLevel[pos - 1];
    const next = sameLevel[pos + 1];
    const results = new Array(topic.exercises.length).fill(null);

    app.innerHTML = `
      ${backBtn}
      <h1>${esc(topic.title)}</h1>
      <p class="g-sub">${esc(topic.uz)} · ${esc(topic.level)}</p>

      <div class="g-sec"><h2>Vaziyat</h2><p>${esc(topic.situation)}</p></div>

      <div class="g-sec">
        <h2>Qoida</h2>
        <p>${esc(topic.rule)}</p>
        <div class="g-formula">${esc(topic.formula)}</div>
        <p><b>O'zbek tili bilan farqi:</b> ${esc(topic.compare)}</p>
      </div>

      ${exceptionsHtml(topic)}

      <div class="g-sec">
        <h2>Hayotiy misollar</h2>
        ${topic.examples.map((e) => `<div class="g-ex"><span>${esc(e.en)}</span><span class="g-uz">${esc(e.uz)}</span></div>`).join("")}
      </div>

      ${listenHtml(topic)}

      <div class="g-sec g-mistake">
        <h2>O'rganuvchilar ko'p qiladigan xato</h2>
        <p><span class="g-wrong">${esc(topic.mistake.wrong)}</span> → <span class="g-right">${esc(topic.mistake.right)}</span></p>
        <p>${esc(topic.mistake.note)}</p>
      </div>

      <div class="g-sec">
        <h2>${esc(topic.exerciseTitle || "Mashq: inglizchaga tarjima qiling")}</h2>
        ${topic.exercises.map((ex, n) => `
          <div class="g-task">
            <p>${n + 1}. ${esc(ex.uz)}</p>
            <div class="g-row">
              <input data-n="${n}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false"
                     placeholder="Inglizchasini yozing" aria-label="Javob ${n + 1}">
              <button type="button" class="g-btn" data-check="${n}">Tekshirish</button>
              <button type="button" class="g-btn g-ghost" data-show="${n}">Javobni ko'rish</button>
            </div>
            <div id="grammarFb${n}" aria-live="polite"></div>
          </div>`).join("")}
        <p class="g-score" id="grammarScore"></p>
      </div>

      <div class="g-nav">
        ${prev ? `<button type="button" class="g-btn g-ghost" data-go="${esc(prev.id)}">← ${esc(prev.title)}</button>` : "<span></span>"}
        ${next ? `<button type="button" class="g-btn" data-go="${esc(next.id)}">${esc(next.title)} →</button>` : ""}
      </div>`;

    const feedback = (n, ok, html) => {
      document.getElementById("grammarFb" + n).innerHTML = `<div class="g-fb ${ok ? "g-ok" : "g-no"}">${html}</div>`;
    };

    const updateScore = () => {
      if (results.some((r) => r === null)) return;
      const correct = results.filter((r) => r === true).length;
      document.getElementById("grammarScore").textContent = `Natija: ${correct}/${results.length}`;
      saveDone(topic.id, correct);
    };

    const check = (n) => {
      const value = app.querySelector(`input[data-n="${n}"]`).value;
      if (!value.trim()) return feedback(n, false, "Avval javobni yozing.");
      const ok = isCorrect(value, topic.exercises[n].answers);
      results[n] = ok;
      feedback(n, ok, ok ? "To'g'ri! ✓" : `Xato. Maslahat: ${esc(topic.exercises[n].hint)}. Yana urinib ko'ring.`);
      updateScore();
    };

    document.getElementById("grammarBack").addEventListener("click", goBack);
    app.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { location.hash = b.dataset.go; }));
    app.querySelectorAll("[data-check]").forEach((b) => b.addEventListener("click", () => check(Number(b.dataset.check))));
    app.querySelectorAll("input[data-n]").forEach((inp) => inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") check(Number(inp.dataset.n));
    }));
    app.querySelectorAll("[data-show]").forEach((b) => b.addEventListener("click", () => {
      const n = Number(b.dataset.show);
      if (results[n] === null) results[n] = false;
      feedback(n, true, `To'g'ri javob: ${esc(topic.exercises[n].answers[0])}`);
      updateScore();
    }));

    // Tinglash tugmalari (UK / US)
    app.querySelectorAll(".g-say-btn").forEach((b) => b.addEventListener("click", () => {
      const item = topic.listen[Number(b.dataset.g)].items[Number(b.dataset.i)];
      const lang = b.dataset.lang;
      const accentText = lang === "en-US" ? item.sayUS : item.sayUK;
      speak(accentText || item.say || item.en, lang, b);
    }));
  }

  /* ---------- 3) Marshrut (#mavzu-id) ---------- */
  function route() {
    stopSpeaking();
    const id = location.hash.slice(1);
    if (id) renderTopic(id); else renderList();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  window.addEventListener("pagehide", stopSpeaking);
  route();
}
