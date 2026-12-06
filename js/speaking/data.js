(() => {
  const API = '/api/speaking';           // backend manzili (kerak bo'lsa o'zgartiring)
  const $ = (id) => document.getElementById(id);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) $('sp-support').hidden = false;

  /* ---------- Tayyor kontent (AI chaqirilmaydi) ---------- */
  const SHADOW = {
    A1: ['My name is Anna and I live in Tashkent.', 'I get up at seven o\'clock every day.', 'Can I have a glass of water, please?'],
    A2: ['Yesterday I went to the market with my sister.', 'I would like to book a table for two people.', 'My favourite subject at school is English.'],
    B1: ['I have been learning English for about two years.', 'If I had more free time, I would travel more often.', 'The meeting was postponed because the manager was ill.'],
    B2: ['Although it was raining, we decided to continue the trip.', 'I strongly believe that technology has changed how we communicate.', 'Had I known about the delay, I would have taken another route.'],
    IELTS: ['In my opinion, public transport should be much cheaper.', 'One thing I really enjoy about my hometown is its atmosphere.', 'There are several reasons why people prefer to work remotely.']
  };
  const QUESTIONS = {
    A1: ['What is your name?', 'Where do you live?', 'What do you eat for breakfast?'],
    A2: ['What did you do last weekend?', 'Describe your best friend.', 'What do you usually do after school or work?'],
    B1: ['Tell me about a trip you enjoyed. Why was it special?', 'What are the advantages of learning online?', 'Describe a person who has influenced you.'],
    B2: ['Do you think social media does more harm than good? Why?', 'How might cities change in the next twenty years?', 'Talk about a difficult decision you had to make.'],
    IELTS: ['Part 1: Do you work or are you a student?', 'Part 2: Describe a place you would like to visit. You should say where it is, what you would do there and why you want to go.', 'Part 3: How has tourism changed in your country?']
  };
  const TIME = { A1: 30, A2: 40, B1: 60, B2: 90, IELTS: 120 };

  const state = { mode: 'shadow', i: 0, rec: null, timerId: null, sid: crypto.randomUUID(), history: [] };
  const level = () => $('sp-level').value;
  const accent = () => $('sp-accent').value;
  const list = () => (state.mode === 'shadow' ? SHADOW : QUESTIONS)[level()];

  /* ---------- TTS ---------- */
  function speak(text, onend) {
    if (!('speechSynthesis' in window)) return onend && onend();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = accent();
    const v = speechSynthesis.getVoices().find((x) => x.lang === accent());
    if (v) u.voice = v;
    u.rate = level() === 'A1' ? 0.85 : 0.95;
    if (onend) u.onend = onend;
    speechSynthesis.speak(u);
  }

  /* ---------- STT ---------- */
  function listen(btn, target, onDone) {
    if (!SR) return;
    if (state.rec) { state.rec.stop(); return; }
    const r = new SR();
    r.lang = accent(); r.interimResults = true; r.continuous = false;
    let finalText = '';
    r.onresult = (e) => {
      let interim = '';
      for (const res of e.results) (res.isFinal ? (finalText += res[0].transcript + ' ') : (interim += res[0].transcript));
      target.value = (finalText + interim).trim();
    };
    r.onerror = (e) => { target.placeholder = e.error === 'not-allowed' ? 'Mikrofonga ruxsat bering' : 'Aniqlanmadi, qayta urinib ko\'ring'; };
    r.onend = () => {
      state.rec = null; btn.classList.remove('live'); btn.textContent = btn.dataset.label; stopTimer();
      if (target.value.trim() && onDone) onDone(target.value.trim());
    };
    btn.dataset.label = btn.textContent; btn.textContent = 'To\'xtatish'; btn.classList.add('live');
    state.rec = r; r.start();
  }

  /* ---------- Taymer ---------- */
  function startTimer() {
    stopTimer(); const t0 = Date.now(); const limit = state.mode === 'question' ? TIME[level()] : 0;
    state.timerId = setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000);
      const shown = limit ? Math.max(limit - s, 0) : s;
      $('sp-timer').textContent = String(Math.floor(shown / 60)).padStart(2, '0') + ':' + String(shown % 60).padStart(2, '0');
      if (limit && s >= limit && state.rec) state.rec.stop();
    }, 250);
  }
  function stopTimer() { clearInterval(state.timerId); }

  /* ---------- Tez mashqlar ---------- */
  const words = (s) => s.toLowerCase().replace(/[^a-z' ]/g, '').split(/\s+/).filter(Boolean);
  function similarity(a, b) {            // so'zlar bo'yicha LCS
    const A = words(a), B = words(b);
    const dp = Array.from({ length: A.length + 1 }, () => Array(B.length + 1).fill(0));
    for (let i = 1; i <= A.length; i++) for (let j = 1; j <= B.length; j++)
      dp[i][j] = A[i - 1] === B[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return A.length ? Math.round((dp[A.length][B.length] / A.length) * 100) : 0;
  }
  function render() {
    const items = list(); state.i %= items.length;
    $('sp-prompt').textContent = items[state.i];
    $('sp-count').textContent = (state.mode === 'shadow' ? 'Shadowing' : 'Savol') + ' ' + (state.i + 1) + ' / ' + items.length;
    $('sp-listen').textContent = state.mode === 'shadow' ? 'Eshitish' : 'Savolni o\'qish';
    $('sp-transcript').value = ''; $('sp-result').textContent = ''; $('sp-timer').textContent = '00:00';
  }
  $('sp-listen').onclick = () => speak(list()[state.i]);
  $('sp-rec').onclick = () => {
    const btn = $('sp-rec'); speechSynthesis.cancel(); $('sp-transcript').value = '';
    listen(btn, $('sp-transcript'), (text) => {
      $('sp-result').textContent = state.mode === 'shadow'
        ? 'O\'xshashlik: ' + similarity(list()[state.i], text) + '%' + (similarity(list()[state.i], text) >= 80 ? ' — yaxshi!' : ' — yana bir bor eshiting va takrorlang.')
        : 'Javobingiz saqlandi. Matnni tahrirlab, "AI suhbat" bo\'limida tahlil qildirishingiz mumkin.';
    });
    if (state.rec) startTimer();
  };
  $('sp-retry').onclick = () => { if (state.rec) state.rec.abort(); state.rec = null; $('sp-rec').classList.remove('live'); $('sp-rec').textContent = 'Yozishni boshlash'; render(); };
  $('sp-next').onclick = () => { state.i++; render(); };
  document.querySelectorAll('.sp-seg button').forEach((b) => b.onclick = () => {
    state.mode = b.dataset.mode; state.i = 0;
    document.querySelectorAll('.sp-seg button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    render();
  });
  ['sp-level'].forEach((id) => $(id).addEventListener('change', () => { state.i = 0; render(); }));

  /* ---------- Tablar ---------- */
  document.querySelectorAll('.sp-tabs button').forEach((b) => b.onclick = () => {
    document.querySelectorAll('.sp-tabs button').forEach((x) => x.setAttribute('aria-selected', x === b));
    ['quick', 'chat', 'log'].forEach((t) => ($('sp-' + t).hidden = t !== b.dataset.tab));
    if (b.dataset.tab === 'log') loadErrors();
    if (b.dataset.tab === 'chat' && !state.history.length) opener();
  });

  /* ---------- AI suhbat ---------- */
  function addMsg(role, text) {
    const d = document.createElement('div'); d.className = 'sp-msg ' + role; d.textContent = text;
    $('sp-msgs').appendChild(d); $('sp-msgs').scrollTop = 1e9;
  }
  async function api(path, opts) {
    const r = await fetch(API + path, { headers: { 'Content-Type': 'application/json', 'X-User-Id': localStorage.getItem('uid') || (localStorage.setItem('uid', crypto.randomUUID()), localStorage.getItem('uid')) }, ...opts });
    if (r.status === 429) throw new Error('Bugungi AI suhbat limiti tugadi. Tez mashqlar cheksiz ishlaydi.');
    if (!r.ok) throw new Error('Server xatosi. Birozdan keyin urinib ko\'ring.');
    return r.json();
  }
  function opener() {
    const q = QUESTIONS[level()][0];
    state.history.push({ role: 'assistant', content: q }); addMsg('ai', q); speak(q);
  }
  $('sp-chat-rec').onclick = () => listen($('sp-chat-rec'), $('sp-say'));
  $('sp-chat-retry').onclick = () => { if (state.rec) state.rec.abort(); state.rec = null; $('sp-chat-rec').classList.remove('live'); $('sp-chat-rec').textContent = 'Mikrofon'; $('sp-say').value = ''; };
  $('sp-send').onclick = async () => {
    const text = $('sp-say').value.trim(); if (!text) return;
    $('sp-send').disabled = true; addMsg('me', text); $('sp-say').value = '';
    try {
      const data = await api('/turn', { method: 'POST', body: JSON.stringify({ session_id: state.sid, level: level(), topic: $('sp-topic').value, text, history: state.history.slice(-8) }) });
      state.history.push({ role: 'user', content: text }, { role: 'assistant', content: data.reply });
      addMsg('ai', data.reply); speak(data.reply); showFeedback(data.feedback, data.errors);
      if (data.remaining != null) $('sp-usage').textContent = 'Bugun qoldi: ' + data.remaining;
    } catch (e) { addMsg('ai', e.message); }
    $('sp-send').disabled = false;
  };
  function showFeedback(fb, errors) {
    const box = $('sp-feedback'); box.replaceChildren(); box.hidden = false;
    const ul = document.createElement('ul'); ul.className = 'sp-scores';
    [['Grammatika', fb.grammar], ['Lug\'at', fb.vocabulary], ['Ravonlik', fb.fluency], ['Savolga moslik', fb.relevance]].forEach(([k, v]) => {
      const li = document.createElement('li'); li.textContent = k + ': ' + v; ul.appendChild(li);
    });
    box.appendChild(ul);
    if (fb.summary) { const p = document.createElement('p'); p.textContent = fb.summary; box.appendChild(p); }
    (errors || []).slice(0, 2).forEach((e) => {
      const d = document.createElement('div'); d.className = 'sp-fix';
      const s = document.createElement('s'); s.textContent = e.original;
      const b = document.createElement('strong'); b.textContent = e.correction;
      const r = document.createElement('div'); r.textContent = e.rule;
      d.append(s, document.createTextNode(' → '), b, r); box.appendChild(d);
    });
  }

  /* ---------- Xatolar daftari ---------- */
  async function loadErrors() {
    const ul = $('sp-errlist'); ul.replaceChildren();
    try {
      const rows = await api('/errors');
      if (!rows.length) { ul.innerHTML = '<li>Hozircha xato yo\'q. AI suhbatda gapiring, takrorlanadigan xatolar shu yerda to\'planadi.</li>'; return; }
      rows.forEach((x) => {
        const li = document.createElement('li');
        const n = document.createElement('span'); n.className = 'n'; n.textContent = x.count + ' marta';
        const a = document.createElement('div'); const s = document.createElement('s'); s.textContent = x.original;
        const b = document.createElement('strong'); b.textContent = x.correction; a.append(s, ' → ', b);
        const r = document.createElement('div'); r.className = 'sp-meta'; r.textContent = x.rule;
        li.append(n, a, r); ul.appendChild(li);
      });
    } catch (e) { const li = document.createElement('li'); li.textContent = e.message; ul.appendChild(li); }
  }

  speechSynthesis && (speechSynthesis.onvoiceschanged = () => {});
  render();
})();
