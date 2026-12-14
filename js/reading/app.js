/* StepwiseSchool Reading (data.js dan keyin ulanadi)
   Ixtiyoriy maydonlar: vocab [en, uz, ipa, pos, example]; mcq {explain} */
(function () {
  "use strict";
  const root = document.getElementById("reading-app");

  /* ===== 1. Saqlash ===== */
  const load = (key, base) => {
    try { return Object.assign(base, JSON.parse(localStorage.getItem(key))); } catch (e) { return base; }
  };
  const put = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { } };
  const KEY = "stepwise.reading.v1";
  const store = load(KEY, { read: {}, opened: {}, score: {}, size: 1.2 });

  /* ===== 2. Yordamchilar ===== */
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => root.querySelectorAll(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s).toLowerCase().replace(/[ʻʼ‘’`´]/g, "'").replace(/\s+/g, " ").replace(/^[\s.,!?;:"]+|[\s.,!?;:"]+$/g, "");
  const plain = (s) => s.replace(/\[\[|\]\]/g, "");
  const words = (r) => plain(r.text.join(" ")).trim().split(/\s+/).length;
  const minutes = (r) => Math.max(1, Math.ceil(words(r) / ({ A1: 60, A2: 80, B1: 110, B2: 140 }[r.level] || 120)));
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const bar = (p) => `<div class="rd-bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
  const isDone = (id) => !!store.read[id] && store.score[id] !== undefined;
  const status = (id) => isDone(id) ? "✓ Tugallangan" : store.read[id] ? "O'qildi" : store.score[id] !== undefined ? "Test bajarilgan" : store.opened[id] ? "Boshlangan" : "Yangi";

  /* ===== 3. Audio ===== */
  let session = 0;
  function stopAudio() {
    session++;
    window.speechSynthesis?.cancel();
    $$(".speaking").forEach((p) => p.classList.remove("speaking"));
  }
  function utter(text) {
    const u = new SpeechSynthesisUtterance(text);
    let accent = "gb";
    try { accent = localStorage.getItem("vocabAccent") || "gb"; } catch (e) { }
    u.lang = accent === "us" ? "en-US" : "en-GB";
    const voice = speechSynthesis.getVoices().find((v) => v.lang.replace("_", "-") === u.lang);
    if (voice) u.voice = voice;
    u.rate = 0.85;
    return u;
  }

  /* ===== 4. Ro'yxat ===== */
  let level = (new URLSearchParams(location.search).get("level") || "").toUpperCase();
  if (!READING_LEVELS.some((l) => l.id === level)) level = "ALL";
  let query = "";

  function showList() {
    stopAudio();
    closeWord();
    const done = READINGS.filter((r) => isDone(r.id)).length;
    const scores = READINGS.map((r) => store.score[r.id]).filter((s) => s !== undefined);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + "%" : "—";
    const pills = [{ id: "ALL", name: "All" }, ...READING_LEVELS];

    root.innerHTML = `
      <header class="rd-head"><h1>Reading</h1><p>Darajani tanlang, matnni o'qing va topshiriqlarni bajaring.</p></header>
      <div class="rd-stats">
        ${[[READINGS.length, "matn"], [done, "tugallangan"], [avg, "o'rtacha test natijasi"], [pct(done, READINGS.length) + "%", "umumiy natija"]]
          .map(([v, l]) => `<span><b>${v}</b> ${l}</span>`).join("")}
        ${bar(pct(done, READINGS.length))}
      </div>
      <details class="rd-stats"><summary>Batafsil natijalar</summary>${analytics()}</details>
      <div class="rd-filters">
        <div class="rd-pills" role="tablist">${pills.map((p) => `<button class="rd-pill" role="tab" aria-selected="${p.id === level}" data-level="${p.id}">${p.name}<em>${READINGS.filter((r) => p.id === "ALL" || r.level === p.id).length}</em></button>`).join("")}</div>
        <input class="rd-search" type="search" placeholder="Matn qidirish | Search" value="${esc(query)}" aria-label="Matn qidirish">
      </div>
      <p class="rd-summary"></p>
      <div class="rd-grid"></div>`;

    $$(".rd-pill").forEach((b) => (b.onclick = () => {
      level = b.dataset.level;
      const u = new URL(location.href);
      level === "ALL" ? u.searchParams.delete("level") : u.searchParams.set("level", level);
      history.replaceState(null, "", u);
      showList();
    }));
    $(".rd-search").oninput = (e) => { query = e.target.value; drawGrid(); };
    drawGrid();
  }

  function analytics() {
    const rows = READING_LEVELS.map((l) => {
      const all = READINGS.filter((r) => r.level === l.id);
      return `<li>${l.name}: ${all.filter((r) => isDone(r.id)).length} / ${all.length} tugallangan</li>`;
    });
    const miss = {};
    (store.attempts || []).forEach((a) => a.missed.forEach((t) => (miss[t] = (miss[t] || 0) + 1)));
    const names = { mcq: "Test", note: "Note completion", tfng: "True/False/NG", match: "Matching", short: "Short answer", vocab: "Vocabulary" };
    const errors = Object.entries(miss).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${names[t] || t}: ${n}`).join(", ");
    return `<ul>${rows.join("")}</ul><p>Xatolar: ${errors || "hozircha yo'q"}</p>
      <p>Saqlangan so'zlar: ${Words.saved().length} · O'rganilgan: ${Words.learned().length} · <a href="vocabulary.html">Mening so'zlarim</a></p>`;
  }

  function drawGrid() {
    const q = norm(query);
    // Sarlavha (EN) va tarjima matni (UZ) bo'yicha qidiradi
    const list = READINGS.filter((r) => (level === "ALL" || r.level === level) && norm([r.title, r.uzTitle, plain(r.text.join(" ")), r.translation.join(" ")].join(" ")).includes(q));
    $(".rd-summary").textContent = `${list.length} ta matn`;
    $(".rd-grid").innerHTML = list.length ? list.map((r) => `
      <article class="rd-card ${isDone(r.id) ? "is-read" : ""}" tabindex="0" role="button" data-id="${r.id}">
        <div class="rd-card-top"><span class="rd-level">${r.level}</span><span class="rd-badge">${status(r.id)}</span></div>
        <h3>${r.title}</h3><small lang="uz">${r.uzTitle || ""}</small>
        <p>${plain(r.text.join(" ")).slice(0, 100)}…</p>
        <footer>${words(r)} so'z · ${minutes(r)} daqiqa${store.score[r.id] !== undefined ? ` · Test: ${store.score[r.id]}%` : ""}</footer>
        <span class="rd-action">${isDone(r.id) ? "Qayta o'qish" : store.opened[r.id] ? "Davom etish" : "O'qishni boshlash"}</span>
      </article>`).join("") : '<p class="rd-empty">Hech narsa topilmadi. Boshqacha yozib ko\'ring.</p>';
    $$(".rd-card").forEach((c) => {
      c.onclick = () => openReading(c.dataset.id);
      c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); c.click(); } };
    });
  }

  /* ===== 5. So'z oynasi ===== */
  const pop = document.createElement("div");
  pop.className = "rd-pop";
  pop.setAttribute("role", "dialog");
  pop.hidden = true;
  document.body.append(pop);
  let opener;

  function closeWord() {
    if (pop.hidden) return;
    pop.hidden = true;
    opener?.focus({ preventScroll: true });
  }
  function findWord(r, text) {
    const w = norm(text);
    const forms = [w, w.replace(/s$/, ""), w.replace(/d$/, ""), w.replace(/ed$/, ""), w.replace(/ing$/, ""), w.replace(/ing$/, "e")];
    return forms.map((f) => r.vocab.find((v) => norm(v[0]) === f)).find(Boolean);
  }
  function openWord(r, el) {
    const text = el.dataset.w;
    const found = findWord(r, text);
    const info = { ...Words.get(found ? found[0] : text), ...(found ? Words.from(found) : { en: text }) };
    const { en, uz = "Tarjima hali qo'shilmagan", ipa, pos, ex: example, exUz } = info;
    const isSaved = () => !!Words.get(en)?.saved;
    opener = el;
    pop.innerHTML = `<button class="rd-close" aria-label="Yopish">×</button>
      <strong>${en}</strong><small>${[ipa, pos].filter(Boolean).join(" · ")}</small>
      <p>${uz}</p>${example ? `<p><i>${example}</i><br>${exUz || ""}</p>` : ""}
      <button class="rd-btn rd-ghost" data-a="say">Tinglash</button>
      <button class="rd-btn rd-ghost" data-a="save" aria-pressed="${isSaved()}">${isSaved() ? "Saqlangan" : "Saqlash"}</button>`;
    pop.hidden = false;
    const box = el.getBoundingClientRect();
    pop.style.top = `${box.bottom + scrollY + 8}px`;
    pop.style.left = `${Math.max(12, Math.min(box.left + scrollX, innerWidth - 292))}px`;
    pop.querySelector(".rd-close").onclick = closeWord;
    pop.querySelector('[data-a="say"]').onclick = () => { stopAudio(); Words.say(info); };
    pop.querySelector('[data-a="save"]').onclick = (e) => {
      Words.toggle(en, "saved", info, r.id);
      e.target.textContent = isSaved() ? "Saqlangan" : "Saqlash";
      e.target.setAttribute("aria-pressed", isSaved());
      paintMarks();
    };
    pop.querySelector(".rd-close").focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeWord());
  document.addEventListener("click", (e) => { if (!pop.contains(e.target) && !e.target.closest("[data-w]")) closeWord(); });

  /* ===== 6. O'qish sahifasi ===== */
  function card(entry) {
    const w = { ...Words.get(entry[0]), ...Words.from(entry) };
    const meta = [w.ipa, w.pos].filter(Boolean).join(" · ");
    return `<li><button class="hl" data-w="${esc(w.en)}">${w.en}</button>
      ${meta ? `<small>${meta}</small>` : ""}<span>${w.uz}</span>
      ${w.ex ? `<small><i>${w.ex}</i>${w.exUz ? "<br>" + w.exUz : ""}</small>` : ""}
      <div class="rd-card-actions"><button data-say="${esc(w.en)}" aria-label="${esc(w.en)}: tinglash">🔊 Tinglash</button>
      <button data-mark="${esc(w.en)}"></button></div></li>`;
  }
  function paintMarks() {
    $$("[data-mark]").forEach((b) => {
      const on = !!Words.get(b.dataset.mark)?.saved;
      b.textContent = on ? "★ Saqlangan" : "☆ Saqlash";
      b.setAttribute("aria-pressed", on);
    });
  }

  function openReading(id) {
    stopAudio();
    closeWord();
    const i = READINGS.findIndex((x) => x.id === id), r = READINGS[i];
    const prev = READINGS[i - 1], next = READINGS[i + 1];
    store.opened[id] = true;
    put(KEY, store);
    const hl = (s) => s.replace(/\[\[(.+?)\]\]/g, (_, w) => `<span class="hl" role="button" tabindex="0" data-w="${esc(w)}">${w}</span>`);
    const answers = [];
    // extra: {type:"tfng"|"match"|"short"|"vocab", q, options, answer, explain}
    const questions = [...r.mcq, ...(r.extra || [])].map((q) => q.type === "tfng"
      ? { ...q, options: ["True", "False", "Not Given"] } : q);
    const field = (q, n) => q.type === "short"
      ? `<input class="rd-gap" data-q aria-label="Qisqa javob" autocomplete="off">`
      : q.type === "match"
        ? `<select class="rd-gap" data-q aria-label="Moslikni tanlang"><option value="">Tanlang</option>${q.options.map((o, k) => `<option value="${k}">${o}</option>`).join("")}</select>`
        : q.options.map((o, k) => `<label class="rd-opt"><input type="radio" name="q${n}" value="${k}"><span>${o}</span></label>`).join("");
    const notes = r.notes.items.map((t) => t.replace(/\{\{(.+?)\}\}/g, (_, a) => {
      answers.push(a.split("|"));
      return `<input class="rd-gap" autocomplete="off" autocapitalize="off" aria-label="${answers.length}-bo'sh joy">`;
    }));

    root.innerHTML = `<div class="rd-reader">
      <div class="rd-top"><button class="rd-link" id="back">← Ro'yxatga qaytish</button><span class="rd-count">${i + 1} / ${READINGS.length} · <span id="state">${status(id)}</span></span></div>
      ${bar(pct(i + 1, READINGS.length))}
      <article class="rd-paper">
        <span class="rd-level">${r.level}</span> <span class="rd-count">${words(r)} so'z · ${minutes(r)} daqiqa</span>
        <h2>${r.title}</h2><p class="rd-count" lang="uz">${r.uzTitle || ""}</p>
        <div class="rd-tools">
          <button class="rd-btn rd-ghost" id="play">Tinglash</button>
          <button class="rd-btn rd-ghost" id="stop">To'xtatish</button>
          <button class="rd-btn rd-ghost" id="tr" aria-pressed="false">Tarjimani ko'rsatish</button>
          <button class="rd-btn rd-ghost" data-size="-0.08" aria-label="Shriftni kichraytirish">A−</button>
          <button class="rd-btn rd-ghost" data-size="0.08" aria-label="Shriftni kattalashtirish">A+</button>
        </div>
        <div class="rd-text" style="--size:${store.size}rem">${r.text.map((p, n) => `<p>${hl(p)}</p><p class="rd-tr" lang="uz" hidden>${r.translation[n] || ""}</p>`).join("")}</div>
      </article>
      <section class="rd-block"><h3>Yangi so'zlar</h3>
        <ul class="rd-vocab">${r.vocab.map(card).join("")}</ul>
      </section>
      <section class="rd-block"><h3>Test</h3>
        ${questions.map((q, n) => `<fieldset class="rd-q"><legend>${n + 1}. ${q.q}</legend>${field(q, n)}<p class="rd-fb" hidden></p></fieldset>`).join("")}
      </section>
      <section class="rd-block"><h3>Note completion</h3>
        <p class="rd-note-title">${r.notes.title}</p>
        <ul class="rd-notes">${notes.map((t) => `<li>${t}</li>`).join("")}</ul>
        <ul class="rd-fb" id="gap-fb"></ul>
        <div class="rd-actions"><button class="rd-btn" id="check">Javoblarni tekshirish</button><span class="rd-score" id="score" aria-live="polite"></span></div>
      </section>
      <nav class="rd-nav">
        <button class="rd-btn rd-ghost" id="prev" ${prev ? "" : "disabled"}>← Oldingi</button>
        <button class="rd-btn rd-read" id="read"></button>
        <button class="rd-btn rd-ghost" id="next" ${next ? "" : "disabled"}>Keyingi →</button>
      </nav></div>`;

    window.scrollTo({ top: 0 });
    const paintRead = () => {
      const on = !!store.read[id], b = $("#read");
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "✓ O'qildi" : "O'qildi deb belgilash";
      $("#state").textContent = status(id);
    };
    paintRead();

    $("#back").onclick = showList;
    $("#prev").onclick = () => prev && openReading(prev.id);
    $("#next").onclick = () => next && openReading(next.id);
    $("#read").onclick = () => { store.read[id] = !store.read[id]; put(KEY, store); paintRead(); };
    $$("[data-w]").forEach((b) => {
      b.onclick = () => openWord(r, b);
      if (b.tagName === "SPAN") b.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } };
    });
    const infoFor = (en) => ({ ...Words.get(en), ...Words.from(r.vocab.find((v) => v[0] === en)) });
    $$("[data-say]").forEach((b) => (b.onclick = () => { stopAudio(); Words.say(infoFor(b.dataset.say)); }));
    $$("[data-mark]").forEach((b) => (b.onclick = () => { Words.toggle(b.dataset.mark, "saved", infoFor(b.dataset.mark), r.id); paintMarks(); }));
    paintMarks();
    $("#tr").onclick = (e) => {
      const show = e.target.getAttribute("aria-pressed") !== "true";
      $$(".rd-tr").forEach((p) => (p.hidden = !show));
      e.target.setAttribute("aria-pressed", show);
      e.target.textContent = show ? "Tarjimani yashirish" : "Tarjimani ko'rsatish";
    };
    $$("[data-size]").forEach((b) => (b.onclick = () => {
      store.size = Math.min(1.45, Math.max(1.04, store.size + Number(b.dataset.size)));
      $(".rd-text").style.setProperty("--size", store.size + "rem");
      put(KEY, store);
    }));

    // Tinglash, pauza, davom ettirish
    let playing = false;
    const play = $("#play");
    const reset = () => { stopAudio(); playing = false; play.textContent = "Tinglash"; };
    $("#stop").onclick = reset;
    play.onclick = () => {
      const synth = window.speechSynthesis;
      if (!synth) return (play.textContent = "Brauzer ovozni qo'llamaydi");
      if (playing) {
        const resume = play.textContent === "Davom ettirish";
        resume ? synth.resume() : synth.pause();
        play.textContent = resume ? "Pauza" : "Davom ettirish";
        return;
      }
      stopAudio();
      playing = true;
      play.textContent = "Pauza";
      const current = session, paras = [...$$(".rd-text p:not(.rd-tr)")];
      paras.forEach((p, n) => {
        const u = utter(plain(r.text[n]));
        u.onstart = () => current === session && p.classList.add("speaking");
        u.onend = () => {
          p.classList.remove("speaking");
          if (current === session && n === paras.length - 1) reset();
        };
        synth.speak(u);
      });
    };

    /* ===== 7. Tekshirish ===== */
    $("#check").onclick = () => {
      const gaps = [...$$(".rd-gap:not([data-q])")], sets = [...$$(".rd-q")];
      if (sets.some((f) => !f.querySelector(":checked") && !f.querySelector("[data-q]")?.value.trim()) || gaps.some((g) => !g.value.trim())) {
        $("#score").textContent = "Avval barcha savollarga javob bering.";
        return;
      }
      let ok = 0;
      const missed = [];
      sets.forEach((f, n) => {
        const q = questions[n], input = f.querySelector("[data-q]");
        const picked = input ? input.value : Number(f.querySelector(":checked").value);
        const accepted = [].concat(q.answer);
        const right = q.type === "short" ? accepted.some((x) => norm(x) === norm(picked)) : Number(picked) === q.answer;
        const correct = q.type === "short" ? accepted.join(" / ") : q.options[q.answer];
        if (right) ok++; else missed.push(q.type || "mcq");
        if (input) { input.classList.toggle("good", right); input.classList.toggle("bad", !right); }
        f.querySelectorAll(".rd-opt").forEach((l, k) => {
          l.classList.toggle("good", k === q.answer);
          l.classList.toggle("bad", k === picked && !right);
        });
        const fb = f.querySelector(".rd-fb");
        fb.hidden = false;
        fb.textContent = (right ? "To'g'ri." : `Noto'g'ri. To'g'ri javob: ${correct}.`) + (q.explain ? " " + q.explain : "");
      });
      const wrong = [];
      gaps.forEach((g, n) => {
        const good = answers[n].some((a) => norm(a) === norm(g.value));
        if (good) ok++;
        else wrong.push(`<li>${n + 1}-bo'sh joy: to'g'ri javob "${esc(answers[n].join(" / "))}". Imlo va so'z shaklini tekshiring.</li>`);
        g.classList.toggle("good", good);
        g.classList.toggle("bad", !good);
      });
      $("#gap-fb").innerHTML = wrong.join("");
      const total = sets.length + gaps.length;
      store.score[id] = pct(ok, total);
      wrong.forEach(() => missed.push("note"));
      (store.attempts ||= []).push({ id, at: Date.now(), score: store.score[id], missed });
      store.attempts = store.attempts.slice(-200);
      put(KEY, store);
      $("#score").textContent = `Natija: ${ok} / ${total} (${store.score[id]}%)`;
      $("#state").textContent = status(id);
    };
  }

  showList();
})();
