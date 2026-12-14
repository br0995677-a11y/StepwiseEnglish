/* "Mening so'zlarim" bo'limi (vocab app.js dan keyin) */
(() => {
    const box = document.createElement("details");
    box.className = "my-words";
    box.id = "my-words";
    box.open = Words.saved().length > 0;
    topicsGrid.before(box);
    let card = null; // takrorlash: {queue, open}

    // Mavzudan saqlangan so'zning tarjimasini data.js dan olish
    const dictionary = new Map(vocabularyData.flatMap((t) => t.words).map((w) => [w.en.toLowerCase(), w]));
    const full = (r) => ({ ...dictionary.get(r.en.toLowerCase()), ...r });

    function render() {
        const list = Words.saved().map(full);
        let review = "";
        if (card?.queue.length) {
            const w = full(card.queue[0]);
            review = `<div class="review"><strong>${escapeHtml(w.en)}</strong>
        ${card.open ? `<p>${escapeHtml(w.uz || "Tarjima yo‘q")}</p>
          <button data-a="yes">Bildim</button><button data-a="no">Bilmadim</button>`
                    : `<p><button data-a="show">Tarjimani ko‘rish</button></p>`}</div>`;
        }
        box.innerHTML = `<summary>Mening so‘zlarim (${list.length})</summary>
      ${list.length ? `<button data-a="review">Takrorlash</button>${review}<ul>${list.map((w) => `
        <li data-en="${escapeHtml(w.en)}"><span><b>${escapeHtml(w.en)}</b> ${escapeHtml([w.ipa, w.pos].filter(Boolean).join(" "))}<br>${escapeHtml(w.uz || "")}
        ${w.ex ? `<br><i>${escapeHtml(w.ex)}</i> ${escapeHtml(w.exUz || "")}` : ""}</span>
        <button data-a="say" aria-label="Tinglash">🔊</button>
        <button data-a="learned" aria-pressed="${!!w.learned}">O‘rganildi</button>
        <button data-a="remove">O‘chirish</button></li>`).join("")}</ul>`
                : "<p>Reading yoki mavzu ichida so‘zni saqlang, u shu yerda chiqadi.</p>"}`;
    }

    box.addEventListener("click", (e) => {
        const a = e.target.dataset.a;
        if (!a) return;
        const en = e.target.closest("li")?.dataset.en;
        if (a === "say") return Words.say(full(Words.get(en)));
        if (a === "remove") Words.toggle(en, "saved");
        if (a === "learned") Words.toggle(en, "learned");
        if (a === "review") card = { queue: Words.saved().sort((x, y) => !!x.learned - !!y.learned), open: false };
        if (a === "show") card.open = true;
        if (a === "yes" || a === "no") {
            const w = card.queue.shift();
            if ((a === "yes") !== !!w.learned) Words.toggle(w.en, "learned");
            if (a === "no") card.queue.push(w);
            card.open = false;
        }
        render();
        renderTopics();
    });
    document.addEventListener("words:change", render);
    addEventListener("pageshow", () => { Words.reload(); render(); renderTopics(); });
    render();
})();
