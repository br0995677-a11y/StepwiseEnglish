/* =====================================================
   StepwiseSchool: Vocabulary
   1. DOM   2. Sozlamalar   3. Yordamchilar   4. Progress
   5. Holat va URL   6. Audio   7. Qidiruv   8. Bosh sahifa
   9. Modal   10. Hodisalar   11. Ishga tushirish
   So'zdagi ixtiyoriy maydonlar: ipaUk, ipaUs, pos, ex, exUz, audioUk, audioUs
   ===================================================== */

/* ================= 1. DOM ================= */
const $ = (id) => document.getElementById(id);
const topicsGrid = $('topicsGrid'), levelTabs = $('levelTabs'), typeTabs = $('typeTabs');
const wordModal = $('wordModal'), modalTitle = $('modalTitle'), modalSubtitle = $('modalSubtitle');
const wordsList = $('wordsList'), closeModal = $('closeModal'), toggleBlurBtn = $('toggleBlurBtn');
const accentSwitch = $('accentSwitch'), searchInput = $('topicSearch');
const clearSearchBtn = $('clearSearch'), searchInfo = $('searchInfo');
const introCard = $('introCard');

const make = (cls, html = '') =>
  Object.assign(document.createElement('div'), { className: cls, innerHTML: html });

// JS orqali qo'shiladigan elementlar
const stats = make('stats');
document.querySelector('.header').before(stats);

const sortSelect = document.createElement('select');
sortSelect.className = 'sort';
sortSelect.setAttribute('aria-label', 'Saralash');
sortSelect.innerHTML = `
  <option value="">Tavsiya etilgan</option>
  <option value="az">Alifbo bo‘yicha</option>
  <option value="words">So‘zlar soni</option>
  <option value="progress">O‘zlashtirish</option>`;
searchInfo.before(sortSelect);

const FILTERS = [['all', 'Barchasi'], ['new', 'Yangi'], ['learned', 'O‘rganilgan'], ['saved', 'Saqlangan']];
const modalTools = make('modal-tools', `
  <div class="topic-progress"></div>
  <input type="search" placeholder="Mavzu ichidan qidirish" aria-label="So‘z qidirish">
  <div class="chips">${FILTERS.map(([id, label]) => `<button type="button" data-f="${id}">${label}</button>`).join('')}</div>`);
wordsList.before(modalTools);
const wordSearch = modalTools.querySelector('input');
const wordsEmpty = make('words-empty', 'Bu yerda hozircha so‘z yo‘q.');
closeModal.setAttribute('aria-label', 'Yopish');

/* ================= 2. SOZLAMALAR ================= */
const TYPES = [
  { id: 'topic', label: 'Topic vocabulary', empty: 'mavzular' },
  { id: 'collocation', label: 'Collocations', empty: 'collocation’lar' },
  { id: 'phrasal', label: 'Phrasal verbs', empty: 'phrasal verb’lar' },
  { id: 'idiom', label: 'Idioms', empty: 'idiom’lar' }
];
const LEVELS = [
  { id: 'ALL', label: 'All' }, { id: 'A1', label: 'A1' }, { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' }, { id: 'B2', label: 'B2' }, { id: 'C1C2', label: 'C1&C2' }
];
const ACCENT_KEY = 'vocabAccent';

/* ================= 3. YORDAMCHILAR ================= */
const typeOf = (t) => t.type || 'topic';

function levelKey(level) {
  const s = String(level).toUpperCase().replace(/\s/g, '');
  return s.startsWith('C') ? 'C1C2' : s;
}
const levelMatches = (topic, level) => level === 'ALL' || levelKey(topic.level) === level;

const normalize = (text) => String(text).toLowerCase()
  .replace(/[ʻʼ‘’`´′]/g, "'").replace(/\s+/g, ' ').trim();
const tokenize = (text) => normalize(text).split(/[\s,.;:!?()\/|\-"“”]+/).filter(Boolean);
const stripNumber = (text) => text.replace(/^\d+\)\s*/, '');
const escapeHtml = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Har bir (bo'lim + daraja) guruhida 1 dan raqamlash
function assignTopicNumbers() {
  const counters = {};
  vocabularyData.forEach(topic => {
    const key = typeOf(topic) + '|' + levelKey(topic.level);
    topic.num = counters[key] = (counters[key] || 0) + 1;
  });
}

/* ================= 4. PROGRESS ================= */
const learnedCount = (t) => t.words.filter(w => Words.get(w.en)?.learned).length;
const percent = (a, b) => b ? Math.floor(a / b * 100) : 0;
const progressBar = (p) =>
  `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;

/* ================= 5. HOLAT VA URL ================= */
const params = new URLSearchParams(location.search);

function typeFromUrl() {
  const v = (params.get('type') || '').toLowerCase();
  return TYPES.some(t => t.id === v) ? v : 'topic';
}
function levelFromUrl() {
  const lv = (params.get('level') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const id = lv.startsWith('C') ? 'C1C2' : lv;
  return LEVELS.some(l => l.id === id) ? id : 'ALL';
}

let currentType = typeFromUrl();
let currentLevel = levelFromUrl();
let currentAccent = 'gb';
try { if (localStorage.getItem(ACCENT_KEY) === 'us') currentAccent = 'us'; } catch (e) { }

let activeTopic = null;
let wordFilter = 'all';
let opener = null;

function syncUrl() {
  try {
    const u = new URL(location.href);
    if (currentType === 'topic') u.searchParams.delete('type');
    else u.searchParams.set('type', currentType);
    if (currentLevel === 'ALL') u.searchParams.delete('level');
    else u.searchParams.set('level', currentLevel);
    history.replaceState(null, '', u);
  } catch (e) { }
}

/* ================= 6. AUDIO ================= */
const VOICES = {
  gb: { lang: 'en-GB', priority: [/daniel.*enhanced/i, /daniel/i, /oliver.*enhanced/i, /oliver/i, /google uk english male/i, /arthur/i, /serena/i] },
  us: { lang: 'en-US', priority: [/samantha.*enhanced/i, /samantha/i, /alex/i, /google us english/i, /microsoft (aria|jenny|guy)/i, /allison/i, /ava/i, /tom/i] }
};
let cachedVoices = [];
let audio = null;

function loadVoices() {
  cachedVoices = window.speechSynthesis?.getVoices() || [];
}

function getVoice(accent) {
  if (!cachedVoices.length) loadVoices();
  const { lang, priority } = VOICES[accent];
  const list = cachedVoices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang.toLowerCase()));
  for (const pattern of priority) {
    const match = list.find(v => pattern.test(v.name));
    if (match) return match;
  }
  return list[0] || null;
}

function stopAudio() {
  audio?.pause();
  window.speechSynthesis?.cancel();
  wordsList.querySelectorAll('.playing').forEach(b => b.classList.remove('playing'));
}

// Audio fayl bo'lsa fayl, bo'lmasa brauzer ovozi
function speakWord(word, btn) {
  stopAudio();
  const file = currentAccent === 'us' ? word.audioUs : word.audioUk;
  const done = () => btn.classList.remove('playing');
  btn.classList.add('playing');

  if (file) {
    audio = new Audio(file);
    audio.onended = audio.onerror = done;
    audio.play().catch(done);
  } else if (window.speechSynthesis) {
    const u = new SpeechSynthesisUtterance(word.en);
    const voice = getVoice(currentAccent);
    if (voice) u.voice = voice;
    u.lang = VOICES[currentAccent].lang;
    u.rate = 0.75;
    u.onend = u.onerror = done;
    window.speechSynthesis.speak(u);
  } else done();
}

/* ================= 7. QIDIRUV ================= */
function levenshtein(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      rowMin = Math.min(rowMin, curr[j]);
    }
    if (rowMin > max) return max + 1;
    prev = curr;
  }
  return prev[b.length];
}

function fuzzyMatchToken(term, token) {
  const max = term.length <= 3 ? 0 : term.length <= 6 ? 1 : 2;
  if (!max) return false;
  if (levenshtein(term, token, max) <= max) return true;
  return token.length > term.length && levenshtein(term, token.slice(0, term.length), max) <= max;
}

const termMatches = (term, text, tokens, fuzzy) =>
  text.includes(term) || (fuzzy && tokens.some(tok => fuzzyMatchToken(term, tok)));

function highlight(text, terms = [], fuzzy = false) {
  const parts = new Set();
  const norm = normalize(text);
  terms.forEach(t => {
    if (norm.includes(t)) parts.add(t);
    else if (fuzzy) tokenize(text).forEach(tok => { if (fuzzyMatchToken(t, tok)) parts.add(tok); });
  });
  if (!parts.size) return escapeHtml(text);

  const pattern = [...parts]
    .sort((a, b) => b.length - a.length)
    .map(p => escapeRegExp(p).replace(/'/g, "['ʻʼ‘’`´′]"))
    .join('|');
  return text
    .split(new RegExp(`(${pattern})`, 'gi'))
    .map((chunk, i) => (i % 2 ? `<mark>${escapeHtml(chunk)}</mark>` : escapeHtml(chunk)))
    .join('');
}

assignTopicNumbers();

const searchIndex = vocabularyData.map(topic => {
  const title = stripNumber(topic.title) + ' ' + stripNumber(topic.uzTitle);
  const words = topic.words.map(w => w.en + ' ' + w.uz).join(' | ');
  return {
    topic,
    titleText: normalize(title), titleTokens: [...new Set(tokenize(title))],
    wordsText: normalize(words), wordsTokens: [...new Set(tokenize(words))]
  };
});

function findTopics(level, query) {
  const q = normalize(query);
  if (!q) {
    const results = vocabularyData.filter(t => typeOf(t) === currentType && levelMatches(t, level));
    return { results, terms: [], fuzzy: false };
  }

  const terms = q.split(' ');
  // Qidiruv joriy bo'limda, barcha darajalar bo'yicha
  const pool = searchIndex.filter(e => typeOf(e.topic) === currentType);
  const run = (fuzzy) => pool
    .map(e => {
      let score = 0;
      for (const t of terms) {
        if (termMatches(t, e.titleText, e.titleTokens, fuzzy)) score += 3;
        else if (termMatches(t, e.wordsText, e.wordsTokens, fuzzy)) score += 1;
        else return null;
      }
      return { topic: e.topic, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map(r => r.topic);

  let results = run(false);
  let fuzzy = false;
  if (!results.length) {
    results = run(true);
    fuzzy = results.length > 0;
  }
  return { results, terms, fuzzy };
}

function getMatchedWordIndexes(topic, terms, fuzzy) {
  return topic.words.flatMap((w, i) => {
    const src = w.en + ' ' + w.uz;
    const text = normalize(src), tokens = fuzzy ? tokenize(src) : [];
    return terms.some(t => termMatches(t, text, tokens, fuzzy)) ? [i] : [];
  });
}

/* ================= 8. BOSH SAHIFA ================= */
function renderTypeTabs() {
  if (!typeTabs) return;
  typeTabs.innerHTML = TYPES.map(t => {
    const count = vocabularyData.filter(x => typeOf(x) === t.id).length;
    return `<button class="level-btn${t.id === currentType ? ' active' : ''}" data-type="${t.id}">${t.label} <span class="level-count">${count}</span></button>`;
  }).join('');
}

function renderLevelTabs() {
  const inType = vocabularyData.filter(t => typeOf(t) === currentType);
  levelTabs.innerHTML = LEVELS.map(l => {
    const count = inType.filter(t => levelMatches(t, l.id)).length;
    return `<button class="level-btn${l.id === currentLevel ? ' active' : ''}" data-level="${l.id}">${l.label} <span class="level-count">${count}</span></button>`;
  }).join('');
}

function renderStats() {
  const list = vocabularyData.filter(t => typeOf(t) === currentType);
  let total = 0, learned = 0, completed = 0;
  list.forEach(t => {
    const n = learnedCount(t);
    total += t.words.length;
    learned += n;
    if (n && n === t.words.length) completed++;
  });
  const p = percent(learned, total);
  stats.innerHTML = [[list.length, 'mavzu'], [learned, 'o‘rganilgan so‘z'], [completed, 'tugallangan mavzu'], [p + '%', 'umumiy natija']]
    .map(([value, label]) => `<span><b>${value}</b> ${label}</span>`).join('') + progressBar(p);
}

function sortTopics(list) {
  const by = {
    az: (a, b) => a.title.localeCompare(b.title),
    words: (a, b) => b.words.length - a.words.length,
    progress: (a, b) => percent(learnedCount(b), b.words.length) - percent(learnedCount(a), a.words.length)
  }[sortSelect.value];
  return by ? [...list].sort(by) : list;
}

function createCard(topic, terms, fuzzy, showLevel) {
  const n = learnedCount(topic), total = topic.words.length, p = percent(n, total);
  const completed = total > 0 && n === total;

  let found = '';
  if (terms.length) {
    const idx = getMatchedWordIndexes(topic, terms, fuzzy);
    if (idx.length) {
      const items = idx.slice(0, 3).map(i => {
        const w = topic.words[i];
        return `<li><b>${highlight(w.en, terms, fuzzy)}</b> — ${highlight(w.uz, terms, fuzzy)}</li>`;
      });
      if (idx.length > 3) items.push(`<li>+${idx.length - 3} ta yana</li>`);
      found = `<ul class="topic-found">${items.join('')}</ul>`;
    }
  }

  const card = make('topic-card' + (completed ? ' done' : ''), `
    <div>
      ${showLevel ? `<span class="topic-level">${escapeHtml(topic.level)}</span>` : ''}
      <div class="topic-icon">${topic.icon}</div>
      <div class="topic-title">${topic.num}) ${highlight(topic.title, terms, fuzzy)}</div>
      <div class="topic-uz">${highlight(topic.uzTitle, terms, fuzzy)}</div>
      ${found}
    </div>
    <div class="card-progress"><span>${n} / ${total} o‘rganildi</span><span>${p}%</span>${progressBar(p)}</div>
    <div class="topic-meta">
      <span>${total} ta so‘z</span>
      <span>${completed ? 'Takrorlash' : n ? 'Davom etish' : 'O‘rganish'}</span>
    </div>`);
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.addEventListener('click', () => openTopicModal(topic, terms.length ? { terms, fuzzy } : null));
  return card;
}

/* ===== Kirish kartasi ===== */
const introModal = make('modal-overlay');
introModal.innerHTML = `
  <div class="modal-content" role="dialog" aria-modal="true" aria-labelledby="introTitle">
    <div class="modal-header">
      <div><h2 id="introTitle" style="font-size:1.3rem"></h2>
      <span id="introSub" style="font-size:.85rem;color:var(--text-muted)"></span></div>
      <button class="close-btn" type="button" aria-label="Yopish">&times;</button>
    </div>
    <div class="intro-scroll"></div>
  </div>`;
document.body.append(introModal);

const closeIntro = () => {
  introModal.classList.remove('open');
  introCard.querySelector('.intro-card')?.classList.remove('active');
};
introModal.addEventListener('click', (e) => {
  if (e.target === introModal || e.target.closest('.close-btn')) closeIntro();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && introModal.classList.contains('open')) closeIntro();
});

function openIntro(data) {
  introModal.querySelector('#introTitle').textContent = `${data.icon} ${data.title}`;
  introModal.querySelector('#introSub').textContent = data.uzTitle;
  introModal.querySelector('.intro-scroll').innerHTML = `
    <div class="intro-hero">
      <img src="${data.image}" alt="" onerror="this.parentNode.remove()">
    </div>
    <p class="intro-lead">${escapeHtml(data.lead)}</p>
    ${data.sections.map(s => `
      <div class="intro-item">
        <div class="intro-item-head"><b>${escapeHtml(s.en)}</b><span>${escapeHtml(s.uz)}</span></div>
        <p>${escapeHtml(s.desc)}</p>
        <div class="intro-chips"><small>Examples:</small>${s.ex.map(x => `<em>${escapeHtml(x)}</em>`).join('')}</div>
      </div>`).join('')}`;
  introModal.querySelector('.intro-scroll').scrollTop = 0;
  introModal.classList.add('open');
  introModal.querySelector('.close-btn').focus();
}

function renderIntro(visible) {
  if (!introCard) return;
  const data = typeof INTRO_DATA !== 'undefined' ? INTRO_DATA[currentType] : null;
  introCard.innerHTML = '';
  if (!visible || !data) return;

  const card = make('intro-card', `
    <div class="intro-img">
      <img src="${data.image}" alt="" loading="lazy"
           onerror="this.parentNode.classList.add('no-img');this.remove()">
      <span class="intro-emoji">${data.icon}</span>
    </div>
    <div class="intro-info">
      <span class="intro-tag">Kirish</span>
      <h2>${escapeHtml(data.title)}</h2>
      <p class="intro-uz">${escapeHtml(data.uzTitle)}</p>
      <p class="intro-ex"><b>Example:</b> ${escapeHtml(data.example)}</p>
      <span class="intro-more">Batafsil o‘qish →</span>
    </div>`);
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  const open = () => { card.classList.add('active'); openIntro(data); };
  card.addEventListener('click', open);
  card.addEventListener('keydown', (e) => {
    if (isActivate(e)) { e.preventDefault(); open(); }
  });
  introCard.append(card);
}

function renderTopics() {
  const q = searchInput.value.trim();
  const { results, terms, fuzzy } = findTopics(currentLevel, q);

  renderStats();
  renderIntro(!q);
  topicsGrid.innerHTML = '';
  clearSearchBtn.hidden = !q;
  searchInfo.hidden = false;

  if (!q) searchInfo.textContent = `${results.length} ta ${currentType === 'topic' ? 'mavzu' : 'bo‘lim'}`;
  else if (!results.length) searchInfo.textContent = '';
  else if (fuzzy) searchInfo.textContent = `“${q}” bo‘yicha aniq natija topilmadi. O‘xshash ${results.length} ta mavzu ko‘rsatilmoqda`;
  else searchInfo.textContent = `“${q}” bo‘yicha ${results.length} ta mavzu topildi`;

  if (!results.length) {
    const msg = q
      ? `“${escapeHtml(q)}” bo‘yicha mavzu topilmadi 😕 Boshqacha yozib ko‘ring.`
      : `Bu bo‘lim uchun tez orada ${TYPES.find(t => t.id === currentType).empty} qo‘shiladi.`;
    topicsGrid.innerHTML = `<p class="words-empty" style="grid-column: 1/-1;">${msg}</p>`;
    return;
  }

  const showLevel = Boolean(q) || currentLevel === 'ALL';
  topicsGrid.append(...sortTopics(results).map(t => createCard(t, terms, fuzzy, showLevel)));
}

/* ================= 9. MODAL ================= */
function createWordRow(word, i, terms, fuzzy, isFound) {
  const row = make('word-item' + (isFound ? ' found' : ''), `
    <div class="word-en-group">
      <button type="button" class="audio-btn" title="Tinglash" aria-label="Tinglash">🔊</button>
      <div class="word-head" tabindex="0" role="button" aria-expanded="false">
        <span class="word-en">${highlight(word.en, terms, fuzzy)}</span>
        <div class="word-sub"></div>
      </div>
    </div>
    <span class="word-uz">${highlight(word.uz, terms, fuzzy)}</span>
    <div class="word-actions">
      <button type="button" data-mark="learned" aria-label="O‘rganildi deb belgilash" title="O‘rganildi">✓</button>
      <button type="button" data-mark="saved" aria-label="Saqlash" title="Saqlash">☆</button>
    </div>
    <div class="word-detail" hidden>${word.ex
      ? `<p>${escapeHtml(word.ex)}</p><p>${escapeHtml(word.exUz || '')}</p>`
      : '<p>Bu so‘z uchun misol hali qo‘shilmagan.</p>'}</div>`);
  row.dataset.i = i;
  return row;
}

// Belgilar, filtr, IPA va progressni yangilaydi
function updateModal() {
  const q = normalize(wordSearch.value);
  let shown = 0;

  wordsList.querySelectorAll('.word-item').forEach(row => {
    const w = activeTopic.words[row.dataset.i];
    const learned = Boolean(Words.get(w.en)?.learned), saved = Boolean(Words.get(w.en)?.saved);
    const passes = { all: true, new: !learned, learned, saved }[wordFilter];
    row.hidden = !(passes && normalize(w.en + ' ' + w.uz).includes(q));
    if (!row.hidden) shown++;

    const [learnedBtn, savedBtn] = row.querySelectorAll('[data-mark]');
    learnedBtn.setAttribute('aria-pressed', learned);
    savedBtn.setAttribute('aria-pressed', saved);
    savedBtn.textContent = saved ? '★' : '☆';
    const ipa = currentAccent === 'us' ? w.ipaUs : w.ipaUk;
    row.querySelector('.word-sub').textContent = [ipa, w.pos].filter(Boolean).join('  ');
  });

  wordsEmpty.hidden = shown > 0;
  const n = learnedCount(activeTopic), total = activeTopic.words.length;
  modalTools.querySelector('.topic-progress').innerHTML =
    `<span>Natijangiz: <b>${n} / ${total}</b></span>${progressBar(percent(n, total))}`;
  modalTools.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === wordFilter));
}

function updateAccentButtons() {
  accentSwitch?.querySelectorAll('.accent-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.accent === currentAccent));
}

function openTopicModal(topic, search = null) {
  const terms = search?.terms || [], fuzzy = search?.fuzzy || false;
  const found = new Set(search ? getMatchedWordIndexes(topic, terms, fuzzy) : []);

  opener = document.activeElement;
  activeTopic = topic;
  wordFilter = 'all';
  wordSearch.value = '';

  modalTitle.textContent = `${topic.icon} ${topic.num}) ${topic.title} — ${topic.uzTitle}`;
  modalSubtitle.textContent = `${topic.level} Daraja • ${topic.words.length} ta so‘z` +
    (found.size ? ` • ${found.size} ta mos so‘z topildi` : '');

  wordsList.classList.remove('hide-uz');
  toggleBlurBtn.classList.remove('active');
  updateAccentButtons();
  wordsList.replaceChildren(
    ...topic.words.map((w, i) => createWordRow(w, i, terms, fuzzy, found.has(i))),
    wordsEmpty
  );
  updateModal();
  wordModal.classList.add('open');
  closeModal.focus();

  if (found.size) {
    requestAnimationFrame(() =>
      wordsList.querySelector('.found')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  }
}

function closeWordModal() {
  wordModal.classList.remove('open');
  stopAudio();
  if (opener?.isConnected) opener.focus();
}

function toggleMark(type, row) {
  const w = activeTopic.words[row.dataset.i];
  Words.toggle(w.en, type, w, activeTopic.title);
  updateModal();
  renderTopics();
  document.dispatchEvent(new Event('words:change'));
}

function toggleDetail(head) {
  const detail = head.closest('.word-item').querySelector('.word-detail');
  detail.hidden = !detail.hidden;
  head.setAttribute('aria-expanded', !detail.hidden);
}

/* ================= 10. HODISALAR ================= */
const isActivate = (e) => e.key === 'Enter' || e.key === ' ';

// Bo'lim va daraja
typeTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('.level-btn');
  if (!btn || btn.dataset.type === currentType) return;
  currentType = btn.dataset.type;
  searchInput.value = '';
  syncUrl();
  renderTypeTabs();
  renderLevelTabs();
  renderTopics();
});

levelTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.level-btn');
  if (!btn) return;
  currentLevel = btn.dataset.level;
  searchInput.value = '';
  syncUrl();
  renderLevelTabs();
  renderTopics();
});

// Qidiruv va saralash
let searchTimer;
function clearSearch() {
  clearTimeout(searchTimer);
  searchInput.value = '';
  renderTopics();
  searchInput.focus();
}
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderTopics, 150);
});
searchInput.addEventListener('keydown', (e) => { if (e.key === 'Escape') clearSearch(); });
clearSearchBtn.addEventListener('click', clearSearch);
sortSelect.addEventListener('change', renderTopics);
topicsGrid.addEventListener('keydown', (e) => {
  if (isActivate(e) && e.target.matches('.topic-card')) { e.preventDefault(); e.target.click(); }
});

// Modal boshqaruvi
accentSwitch?.addEventListener('click', (e) => {
  const btn = e.target.closest('.accent-btn');
  if (!btn) return;
  currentAccent = btn.dataset.accent;
  try { localStorage.setItem(ACCENT_KEY, currentAccent); } catch (err) { }
  stopAudio();
  updateAccentButtons();
  if (activeTopic) updateModal();
});
toggleBlurBtn.addEventListener('click', () => {
  wordsList.classList.toggle('hide-uz');
  toggleBlurBtn.classList.toggle('active');
});
modalTools.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-f]');
  if (btn) { wordFilter = btn.dataset.f; updateModal(); }
});
wordSearch.addEventListener('input', updateModal);
closeModal.addEventListener('click', closeWordModal);
wordModal.addEventListener('click', (e) => { if (e.target === wordModal) closeWordModal(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && wordModal.classList.contains('open')) closeWordModal();
});

// So'zlar ro'yxati
wordsList.addEventListener('click', (e) => {
  const row = e.target.closest('.word-item');
  if (!row) return;
  const audioBtn = e.target.closest('.audio-btn');
  const mark = e.target.closest('[data-mark]');
  const head = e.target.closest('.word-head');

  if (audioBtn) speakWord(activeTopic.words[row.dataset.i], audioBtn);
  else if (mark) toggleMark(mark.dataset.mark, row);
  else if (head) toggleDetail(head);
  else if (e.target.closest('.word-uz')) row.classList.toggle('reveal');
});
wordsList.addEventListener('keydown', (e) => {
  if (isActivate(e) && e.target.matches('.word-head')) { e.preventDefault(); toggleDetail(e.target); }
});

/* ================= 11. ISHGA TUSHIRISH ================= */
if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
renderTypeTabs();
renderLevelTabs();
renderTopics();