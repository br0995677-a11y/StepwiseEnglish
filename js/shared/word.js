/* Reading va Vocabulary uchun yagona so'z bazasi (localStorage: sws.words.v1)
   {en, uz, ipa, pos, ex, exUz, audioUk, audioUs, sources[], saved, savedAt, learned} */
window.Words = (() => {
  const KEY = "sws.words.v1", OLD = "sws.vocab.v1", FLAG = "sws.words.migrated";
  const FIELDS = ["en", "uz", "ipa", "pos", "ex", "exUz", "audioUk", "audioUs"];
  const id = (en) => String(en).toLowerCase().replace(/[ʻʼ‘’`´]/g, "'").replace(/\s+/g, " ").trim();
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  let data = {};
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { } };
  const record = (en) => (data[id(en)] ||= { en, sources: [] });

  function reload() {
    data = read(KEY);
    Object.values(data).forEach((r) => {
      r.sources ||= r.source ? [r.source] : [];
      if (r.savedAt && r.saved === undefined) r.saved = true; // eski Reading yozuvlari
      delete r.source;
    });
  }
  reload();
  // Eski Vocabulary belgilari bir marta ko'chiriladi, eski kalit o'chirilmaydi
  try {
    if (!localStorage.getItem(FLAG)) {
      const old = read(OLD);
      ["saved", "learned"].forEach((type) => Object.entries(old[type] || {}).forEach(([key, at]) => {
        const r = record(key.split("|").pop());
        if (type === "saved") { r.saved = true; r.savedAt = at; } else r.learned = at;
      }));
      persist();
      localStorage.setItem(FLAG, "1");
    }
  } catch (e) { }
  addEventListener("storage", reload);

  // [en, uz, ipa, pos, ex, exUz, audioUk, audioUs] yoki obyekt
  const from = (x) => Array.isArray(x)
    ? Object.fromEntries(FIELDS.map((f, i) => [f, x[i]]).filter(([, v]) => v)) : x;

  function toggle(en, type, info = {}, source) {
    const r = record(en);
    FIELDS.forEach((f) => { if (info[f] && !r[f]) r[f] = info[f]; });
    if (source && !r.sources.includes(source)) r.sources.push(source);
    if (type === "saved") { r.saved = !r.saved; r.savedAt = Date.now(); }
    else r.learned = r.learned ? 0 : Date.now();
    persist();
  }

  function say(r) {
    let accent = "gb";
    try { accent = localStorage.getItem("vocabAccent") || "gb"; } catch (e) { }
    const file = accent === "us" ? r.audioUs : r.audioUk;
    if (file) return void new Audio(file).play().catch(() => { });
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(r.en);
    u.lang = accent === "us" ? "en-US" : "en-GB";
    u.rate = 0.8;
    speechSynthesis.speak(u);
  }

  return {
    from, toggle, say, reload,
    get: (en) => data[id(en)],
    saved: () => Object.values(data).filter((r) => r.saved).sort((a, b) => b.savedAt - a.savedAt),
    learned: () => Object.values(data).filter((r) => r.learned)
  };
})();
