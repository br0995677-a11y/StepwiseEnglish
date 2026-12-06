/* =====================================================================
   SHARED NAVBAR (barcha sahifalar uchun bitta fayl)

   Fayl joyi: js/navbar/navbar.js

   Ishlatish (ildizdagi har bir HTML sahifada):
     <body data-page="reading">
       <header id="siteNavbar" class="navbar"></header>
       <script src="js/navbar/navbar.js"></script>

   - data-page qiymati menyudagi mos bandni "joriy sahifa" qiladi.
   - Skript <header id="siteNavbar"> dan KEYIN, defer'siz turishi kerak,
     shunda theme.js tugmani (#themeToggle) DOMContentLoaded da topa oladi.
   - Barcha havolalar NISBIY (boshida "/" yo'q), shuning uchun
     GitHub Pages'da (username.github.io/repo-nomi/) ham ishlaydi.

   Menyuga o'zgartirish kiritish uchun faqat NAV_ITEMS ni tahrirlang.
   ===================================================================== */
(function () {
  const LEVELS = [
    { code: "", label: "All Levels" },
    { code: "A1", label: "A1 — Beginner" },
    { code: "A2", label: "A2 — Elementary" },
    { code: "B1", label: "B1 — Intermediate" },
    { code: "B2", label: "B2 — Upper-Intermediate" }
  ];

  // Pre-A1 faqat `preA1: true` belgilangan bo'limlarda chiqadi
  const PRE_A1 = { code: "Pre-A1", label: "Pre-A1" };

  // levels: true  → All Levels + A1..B2 havolalari avtomatik yasaladi
  // preA1: true   → All Levels dan keyin Pre-A1 havolasi ham qo'shiladi
  // links: [...]  → qo'lda berilgan havolalar
  const NAV_ITEMS = [
    { page: "grammar", label: "Grammar", href: "grammar.html", levels: true, preA1: true },
    {
      // Vocabulary: darajalar o'rniga 4 ta bo'lim.
      // Darajalar (All, A1, A2, B1, B2, C1&C2) sahifaning ichida chiqadi.
      page: "vocabulary",
      label: "Vocabulary",
      links: [
        { label: "Topic vocabulary", href: "vocabulary.html" },
        { label: "Collocations", href: "vocabulary.html?type=collocation" },
        { label: "Phrasal verbs", href: "vocabulary.html?type=phrasal" },
        { label: "Idioms", href: "vocabulary.html?type=idiom" }
      ]
    },
    { page: "reading", label: "Reading", href: "reading.html", levels: true },
    { page: "listening", label: "Listening", href: "listening.html", levels: true },
    {
      page: "speaking",
      label: "Speaking",
      links: [{ label: "With Friday AI", href: "speaking.html" }]
    },
    { page: "level", label: "Level Test", href: "level.html", levels: true }
  ];

  // Nisbiy yo'l: boshida "/" yo'q
  const LOGO_HREF = "index.html";

  function buildLinks(item) {
    let levels = LEVELS;
    if (item.preA1) {
      // All Levels dan keyin, A1 dan oldin
      levels = [LEVELS[0], PRE_A1, ...LEVELS.slice(1)];
    }

    const links = item.levels
      ? levels.map((lv) => ({
        label: lv.label,
        href: lv.code ? `${item.href}?level=${lv.code}` : item.href
      }))
      : item.links;

    return links
      .map((l) => `<li><a href="${l.href}" class="dropdown-link">${l.label}</a></li>`)
      .join("");
  }

  function buildNavbar(currentPage) {
    const items = NAV_ITEMS.map((item) => `
      <li class="nav-item dropdown${item.page === currentPage ? " current" : ""}">
        <button type="button" class="nav-link dropdown-toggle" aria-expanded="false">
          ${item.label} <span class="arrow">▾</span>
        </button>
        <ul class="dropdown-menu">${buildLinks(item)}</ul>
      </li>`).join("");

    return `
      <div class="nav-container">
        <a href="${LOGO_HREF}" class="nav-logo">Stepwise<span>English</span></a>

        <nav class="nav-menu" id="navMenu" aria-label="Main">
          <ul class="nav-list">${items}</ul>
        </nav>

        <button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to dark theme">🌙</button>
        <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Open menu">☰</button>
      </div>`;
  }

  function closeAllDropdowns(except) {
    document.querySelectorAll(".dropdown").forEach((item) => {
      if (item === except) return;
      item.classList.remove("active");
      const btn = item.querySelector(".dropdown-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function bindNavbar() {
    const mobileToggle = document.getElementById("mobileToggle");
    const navMenu = document.getElementById("navMenu");

    if (mobileToggle && navMenu) {
      mobileToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        navMenu.classList.toggle("open");
      });
    }

    document.querySelectorAll(".dropdown").forEach((dropdown) => {
      const toggleBtn = dropdown.querySelector(".dropdown-toggle");
      if (!toggleBtn) return;

      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isActive = dropdown.classList.contains("active");
        closeAllDropdowns(dropdown);
        dropdown.classList.toggle("active", !isActive);
        toggleBtn.setAttribute("aria-expanded", String(!isActive));
      });
    });

    document.addEventListener("click", () => {
      closeAllDropdowns();
      if (navMenu) navMenu.classList.remove("open");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeAllDropdowns();
      if (navMenu) navMenu.classList.remove("open");
    });
  }

  const host = document.getElementById("siteNavbar");
  if (!host) {
    console.warn('navbar.js: <header id="siteNavbar"> topilmadi. Skriptni header dan keyin joylang.');
    return;
  }

  host.classList.add("navbar");
  host.innerHTML = buildNavbar(document.body.dataset.page || "");
  bindNavbar();
})();
