/* js/reading/images.js — app.js dan KEYIN ulanadi.
   Rasm nomi sarlavhadan olinadi:
   "Learning from Failure" -> reading-imgs//learning-from-failure.jpg (yoki .webp, .png) */
(function () {
    const root = document.getElementById("reading-app");
    if (!root) return;

    const FOLDER = "reading-imgs/";
    const EXTS = [".webp", ".jpg", ".jpeg", ".png"]; // shu tartibda qidiriladi

    // Rasm hali qo'yilmagan bo'lsa ko'rinadigan 16:9 zaxira rasm
    const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' +
        '<rect width="640" height="360" fill="#26324d"/>' +
        '<path d="M320 150c-30-22-70-22-100-10v90c30-12 70-12 100 10 30-22 70-22 100-10v-90c-30-12-70-12-100 10zm0 0v90" ' +
        'fill="none" stroke="#829ddb" stroke-width="6" stroke-linejoin="round"/></svg>');

    const slug = (text) => text.toLowerCase()
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    function makeCover(heading, lazy) {
        const title = (heading.firstChild?.textContent || heading.textContent).trim();
        const img = new Image(640, 360);
        img.className = "rd-cover";
        img.alt = ""; // bezak rasm: sarlavha yonida allaqachon bor
        if (lazy) img.loading = "lazy";
        const name = slug(title);
        let next = 0;
        const tryNext = () => {
            if (next < EXTS.length) img.src = FOLDER + name + EXTS[next++];
            else { img.onerror = null; img.src = PLACEHOLDER; }
        };
        img.onerror = tryNext;
        tryNext();
        // Alt (Mac: Option) + bosish: fayl nomini nusxalaydi
        img.addEventListener("click", (e) => {
            if (!e.altKey) return;
            e.preventDefault();
            e.stopPropagation();
            navigator.clipboard?.writeText(name);
        });
        return img;
    }

    function addCovers() {
        root.querySelectorAll(".rd-card").forEach((card) => {
            const heading = card.querySelector("h3, h2");
            if (heading && !card.querySelector(".rd-cover")) card.prepend(makeCover(heading, true));
        });

        const paper = root.querySelector(".rd-paper");
        const heading = paper?.querySelector("h2");
        if (heading && !paper.querySelector(".rd-cover")) paper.prepend(makeCover(heading, false));
    }

    // app.js sahifani qayta chizganda rasmlar qaytadan qo'shiladi
    new MutationObserver(addCovers).observe(root, { childList: true, subtree: true });
    addCovers();
})();
