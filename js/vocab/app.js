/*--------------------section-1-start----------------------*/
const topicsGrid = document.getElementById('topicsGrid');
const levelTabs = document.getElementById('levelTabs');
const typeTabs = document.getElementById('typeTabs');
const wordModal = document.getElementById('wordModal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const wordsList = document.getElementById('wordsList');
const closeModal = document.getElementById('closeModal');
const toggleBlurBtn = document.getElementById('toggleBlurBtn');
const accentSwitch = document.getElementById('accentSwitch');
const searchInput = document.getElementById('topicSearch');
const clearSearchBtn = document.getElementById('clearSearch');
const searchInfo = document.getElementById('searchInfo');

/* ===== Bo'limlar va darajalar ===== */
const TYPES = [
  { id: 'topic', label: 'Topic vocabulary', empty: 'mavzular' },
  { id: 'collocation', label: 'Collocations', empty: 'collocation’lar' },
  { id: 'phrasal', label: 'Phrasal verbs', empty: 'phrasal verb’lar' },
  { id: 'idiom', label: 'Idioms', empty: 'idiom’lar' }
];

const LEVELS = [
  { id: 'ALL', label: 'All' },
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
  { id: 'B2', label: 'B2' },
  { id: 'C1C2', label: 'C1&C2' }
];

const typeOf = (t) => t.type || 'topic';

// "C1", "C2", "C1&C2" -> "C1C2"; qolganlari o'z holicha
function levelKey(level) {
  const s = String(level).toUpperCase().replace(/\s/g, '');
  return s.startsWith('C') ? 'C1C2' : s;
}

/* ===== Avtomatik raqamlash =====
   Raqam har bir (bo'lim + daraja) guruhi ichida data'dagi tartib bo'yicha 1 dan boshlanadi.
   Masalan: topic/A1 -> 1..65, topic/A2 -> 1..69, phrasal/B1 -> 1..8 */
function assignTopicNumbers() {
  const counters = {};
  vocabularyData.forEach(topic => {
    const key = typeOf(topic) + '|' + levelKey(topic.level);
    counters[key] = (counters[key] || 0) + 1;
    topic.num = counters[key];
  });
}
assignTopicNumbers();

function levelMatches(topic, level) {
  return level === 'ALL' || levelKey(topic.level) === level;
}

/* ===== URL: vocabulary.html?type=idiom&level=B1 ===== */
function typeFromUrl() {
  const v = (new URLSearchParams(location.search).get('type') || '').toLowerCase();
  return TYPES.some(t => t.id === v) ? v : 'topic';
}

function levelFromUrl() {
  const lv = (new URLSearchParams(location.search).get('level') || '')
    .toUpperCase().replace(/[^A-Z0-9]/g, '');
  const id = lv === 'C1' || lv === 'C2' || lv === 'C1&C2' ? 'C1C2' : lv;
  return LEVELS.some(l => l.id === id) ? id : 'ALL';
}

let currentType = typeFromUrl();
let currentLevel = levelFromUrl();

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

/* ===== Ovoz (British + American) ===== */
let cachedVoices = [];
let currentAccent = 'gb';
try {
  const saved = localStorage.getItem('vocabAccent');
  if (saved === 'us' || saved === 'gb') currentAccent = saved;
} catch (e) { }

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices();
}

if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

// British (o'zgarmagan)
function getBritishVoice() {
  if (!cachedVoices.length && 'speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
  }

  const gbVoices = cachedVoices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('en-gb')
  );

  if (gbVoices.length > 0) {
    const priorityList = [
      /daniel.*enhanced/i,
      /daniel/i,
      /oliver.*enhanced/i,
      /oliver/i,
      /google uk english male/i,
      /arthur/i,
      /serena/i
    ];

    for (const pattern of priorityList) {
      const match = gbVoices.find((v) => pattern.test(v.name));
      if (match) return match;
    }

    return gbVoices[0];
  }

  return null;
}

// American (yangi)
function getAmericanVoice() {
  if (!cachedVoices.length && 'speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
  }

  const usVoices = cachedVoices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('en-us')
  );

  if (usVoices.length > 0) {
    const priorityList = [
      /samantha.*enhanced/i,
      /samantha/i,
      /alex/i,
      /google us english/i,
      /microsoft (aria|jenny|guy)/i,
      /allison/i,
      /ava/i,
      /tom/i
    ];

    for (const pattern of priorityList) {
      const match = usVoices.find((v) => pattern.test(v.name));
      if (match) return match;
    }

    return usVoices[0];
  }

  return null;
}

function updateAccentButtons() {
  if (!accentSwitch) return;
  accentSwitch.querySelectorAll('.accent-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.accent === currentAccent)
  );
}

/* ===== Bo'lim (type) tugmalari ===== */
function renderTypeTabs() {
  if (!typeTabs) return;
  typeTabs.innerHTML = TYPES.map(t => {
    const count = vocabularyData.filter(x => typeOf(x) === t.id).length;
    return `<button class="level-btn${t.id === currentType ? ' active' : ''}" data-type="${t.id}">${t.label} <span class="level-count">${count}</span></button>`;
  }).join('');
}

/* ===== Daraja tugmalari: All, A1, A2, B1, B2, C1&C2 ===== */
function renderLevelTabs() {
  const inType = vocabularyData.filter(t => typeOf(t) === currentType);
  levelTabs.innerHTML = LEVELS.map(l => {
    const count = inType.filter(t => levelMatches(t, l.id)).length;
    return `<button class="level-btn${l.id === currentLevel ? ' active' : ''}" data-level="${l.id}">${l.label} <span class="level-count">${count}</span></button>`;
  }).join('');
}

/* ===== Qidiruv ===== */
function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[ʻʼ‘’`´′]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function stripNumber(text) {
  return text.replace(/^\d+\)\s*/, '');
}

const SEPARATORS = /[\s,.;:!?()\/|\-"“”]+/;

function tokenize(text) {
  return normalize(text).split(SEPARATORS).filter(Boolean);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ----- Fuzzy qidiruv ----- */
function levenshtein(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > max) return max + 1;
    prev = curr;
  }
  return prev[b.length];
}

function maxTypos(len) {
  return len <= 3 ? 0 : len <= 6 ? 1 : 2;
}

function fuzzyMatchToken(term, token) {
  const max = maxTypos(term.length);
  if (max === 0) return false;
  if (levenshtein(term, token, max) <= max) return true;
  if (token.length > term.length) {
    return levenshtein(term, token.slice(0, term.length), max) <= max;
  }
  return false;
}

function termMatches(term, text, tokens, fuzzy) {
  if (text.includes(term)) return true;
  return fuzzy && tokens.some(tok => fuzzyMatchToken(term, tok));
}

/* ----- Highlight ----- */
function matchedParts(text, terms, fuzzy) {
  const parts = new Set();
  const norm = normalize(text);
  const tokens = fuzzy ? tokenize(text) : [];

  terms.forEach(t => {
    if (norm.includes(t)) {
      parts.add(t);
    } else if (fuzzy) {
      tokens.forEach(tok => { if (fuzzyMatchToken(t, tok)) parts.add(tok); });
    }
  });
  return [...parts];
}

function highlight(text, terms = [], fuzzy = false) {
  const parts = terms.length ? matchedParts(text, terms, fuzzy) : [];
  if (!parts.length) return escapeHtml(text);

  const pattern = parts
    .sort((a, b) => b.length - a.length)
    .map(p => escapeRegExp(p).replace(/'/g, "['ʻʼ‘’`´′]"))
    .join('|');

  return text
    .split(new RegExp(`(${pattern})`, 'gi'))
    .map((chunk, i) => (i % 2 ? `<mark>${escapeHtml(chunk)}</mark>` : escapeHtml(chunk)))
    .join('');
}

/* ----- Mavzularni qidirish ----- */
const searchIndex = vocabularyData.map(topic => {
  const titleSrc = stripNumber(topic.title) + ' ' + stripNumber(topic.uzTitle);
  const wordsSrc = topic.words.map(w => w.en + ' ' + w.uz).join(' | ');
  return {
    topic,
    titleText: normalize(titleSrc),
    titleTokens: [...new Set(tokenize(titleSrc))],
    wordsText: normalize(wordsSrc),
    wordsTokens: [...new Set(tokenize(wordsSrc))]
  };
});

function findTopics(level, query) {
  const q = normalize(query);

  if (!q) {
    return {
      results: vocabularyData
        .filter(t => typeOf(t) === currentType && levelMatches(t, level))
        .map(topic => ({ topic, inTitle: true })),
      terms: [],
      fuzzy: false
    };
  }

  const terms = q.split(' ');
  // Qidiruv joriy bo'lim (type) ichida, barcha darajalar bo'yicha ishlaydi
  const pool = searchIndex.filter(e => typeOf(e.topic) === currentType);

  const run = (fuzzy) =>
    pool
      .map(entry => {
        let score = 0;
        let inTitle = true;

        for (const t of terms) {
          if (termMatches(t, entry.titleText, entry.titleTokens, fuzzy)) {
            score += 3;
            continue;
          }
          inTitle = false;
          if (termMatches(t, entry.wordsText, entry.wordsTokens, fuzzy)) {
            score += 1;
            continue;
          }
          return null;
        }
        return { topic: entry.topic, inTitle, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

  let results = run(false);
  let fuzzy = false;
  if (results.length === 0) {
    results = run(true);
    fuzzy = results.length > 0;
  }

  return { results, terms, fuzzy };
}

function getMatchedWordIndexes(topic, terms, fuzzy) {
  const found = [];
  topic.words.forEach((w, i) => {
    const src = w.en + ' ' + w.uz;
    const text = normalize(src);
    const tokens = fuzzy ? tokenize(src) : [];
    if (terms.some(t => termMatches(t, text, tokens, fuzzy))) found.push(i);
  });
  return found;
}

function renderTopics(level, query = '') {
  const q = query.trim();
  const isSearching = q.length > 0;
  const { results, terms, fuzzy } = findTopics(level, query);
  const typeInfo = TYPES.find(t => t.id === currentType);

  topicsGrid.innerHTML = '';
  clearSearchBtn.hidden = !isSearching;
  searchInfo.hidden = false;

  if (!isSearching) {
    searchInfo.textContent = `${results.length} ta ${currentType === 'topic' ? 'mavzu' : 'bo‘lim'}`;
  } else if (results.length === 0) {
    searchInfo.textContent = '';
  } else if (fuzzy) {
    searchInfo.textContent = `“${q}” bo‘yicha aniq natija topilmadi. O‘xshash ${results.length} ta mavzu ko‘rsatilmoqda`;
  } else {
    searchInfo.textContent = `“${q}” bo‘yicha ${results.length} ta mavzu topildi`;
  }

  if (results.length === 0) {
    const msg = isSearching
      ? `“${escapeHtml(q)}” bo‘yicha mavzu topilmadi 😕 Boshqacha yozib ko‘ring.`
      : `Bu bo‘lim uchun tez orada ${typeInfo.empty} qo‘shiladi.`;
    topicsGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">${msg}</p>`;
    return;
  }

  const frag = document.createDocumentFragment();

  results.forEach(({ topic }) => {
    let foundHtml = '';
    if (isSearching) {
      const idx = getMatchedWordIndexes(topic, terms, fuzzy);
      if (idx.length) {
        const items = idx.slice(0, 3).map(i => {
          const w = topic.words[i];
          return `<li><b>${highlight(w.en, terms, fuzzy)}</b> — ${highlight(w.uz, terms, fuzzy)}</li>`;
        });
        if (idx.length > 3) items.push(`<li>+${idx.length - 3} ta yana</li>`);
        foundHtml = `<ul class="topic-found">${items.join('')}</ul>`;
      }
    }

    const card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = `
      <div>
        ${(isSearching || level === 'ALL') ? `<span class="topic-level">${escapeHtml(topic.level)}</span>` : ''}
        <div class="topic-icon">${topic.icon}</div>
        <div class="topic-title">${topic.num}) ${highlight(topic.title, terms, fuzzy)}</div>
        <div class="topic-uz">${highlight(topic.uzTitle, terms, fuzzy)}</div>
        ${foundHtml}
      </div>
      <div class="topic-meta">
        <span>${topic.words.length} ta so‘z</span>
        <span>O‘rganish &rarr;</span>
      </div>
    `;
    card.addEventListener('click', () =>
      openTopicModal(topic, isSearching ? { terms, fuzzy } : null)
    );
    frag.appendChild(card);
  });

  topicsGrid.appendChild(frag);
}

/* Bo'lim yoki daraja o'zgarganda hammasini yangilash */
function refresh() {
  syncUrl();
  searchInput.value = '';
  renderTypeTabs();
  renderLevelTabs();
  renderTopics(currentLevel);
}

/* ===== Modal ===== */
function openTopicModal(topic, search = null) {
  const terms = search ? search.terms : [];
  const fuzzy = search ? search.fuzzy : false;
  const foundSet = new Set(search ? getMatchedWordIndexes(topic, terms, fuzzy) : []);

  modalTitle.textContent = `${topic.icon} ${topic.num}) ${topic.title} — ${topic.uzTitle}`;
  modalSubtitle.textContent = foundSet.size
    ? `${topic.level} Daraja • ${topic.words.length} ta so‘z • ${foundSet.size} ta mos so‘z topildi`
    : `${topic.level} Daraja • ${topic.words.length} ta so‘z`;

  wordsList.innerHTML = '';
  wordsList.classList.remove('hide-uz');
  toggleBlurBtn.classList.remove('active');
  updateAccentButtons();

  const frag = document.createDocumentFragment();
  topic.words.forEach((word, i) => {
    const row = document.createElement('div');
    row.className = 'word-item' + (foundSet.has(i) ? ' found' : '');
    row.innerHTML = `
      <div class="word-en-group">
        <button class="audio-btn" data-word="${escapeHtml(word.en)}" title="Tinglash">🔊</button>
        <span class="word-en">${highlight(word.en, terms, fuzzy)}</span>
      </div>
      <span class="word-uz">${highlight(word.uz, terms, fuzzy)}</span>
    `;
    frag.appendChild(row);
  });
  wordsList.appendChild(frag);

  wordModal.classList.add('open');

  if (foundSet.size) {
    requestAnimationFrame(() => {
      const first = wordsList.querySelector('.found');
      if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }
}

function speakWord(text) {
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const isUS = currentAccent === 'us';
  const voice = isUS ? getAmericanVoice() : getBritishVoice();

  utterance.lang = isUS ? 'en-US' : 'en-GB';
  if (voice) {
    utterance.voice = voice;
  }

  utterance.rate = 0.75;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}

/* ===== Hodisalar (events) ===== */
if (typeTabs) {
  typeTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('.level-btn');
    if (!btn || btn.dataset.type === currentType) return;
    currentType = btn.dataset.type;
    refresh();
  });
}

levelTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.level-btn');
  if (!btn) return;
  currentLevel = btn.dataset.level;
  syncUrl();
  searchInput.value = '';
  renderLevelTabs();
  renderTopics(currentLevel);
});

if (accentSwitch) {
  accentSwitch.addEventListener('click', (e) => {
    const btn = e.target.closest('.accent-btn');
    if (!btn) return;
    currentAccent = btn.dataset.accent;
    try { localStorage.setItem('vocabAccent', currentAccent); } catch (err) { }
    updateAccentButtons();
  });
}

let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderTopics(currentLevel, searchInput.value), 150);
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') clearSearch();
});

clearSearchBtn.addEventListener('click', clearSearch);

function clearSearch() {
  searchInput.value = '';
  renderTopics(currentLevel);
  searchInput.focus();
}

toggleBlurBtn.addEventListener('click', () => {
  wordsList.classList.toggle('hide-uz');
  toggleBlurBtn.classList.toggle('active');
});

function closeWordModal() {
  wordModal.classList.remove('open');
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

closeModal.addEventListener('click', closeWordModal);
wordModal.addEventListener('click', (e) => {
  if (e.target === wordModal) closeWordModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && wordModal.classList.contains('open')) {
    closeWordModal();
  }
});

wordsList.addEventListener('click', (e) => {
  const btn = e.target.closest('.audio-btn');
  if (btn) speakWord(btn.dataset.word);
});

renderTypeTabs();
renderLevelTabs();
renderTopics(currentLevel);
/*--------------------section-1-end----------------------*/
