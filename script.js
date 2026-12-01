const BOOKS = [
  {
    id: 1,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    year: 1866,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 671,
    callNo: "PG3326.P7",
    status: "Available",
    available: true,
    bg: "#23303a",
    accent: "#dfb974",
    motif: "arch",
    excerpt: "Rodion Raskolnikov wrestles with guilt, morality, and redemption in Saint Petersburg.",
    synopsis: "Impoverished former student Rodion Raskolnikov convinces himself that extraordinary individuals stand above conventional moral law. After committing a calculated murder in Saint Petersburg, he faces psychological torment and finds unexpected grace through Sonya Marmeladova."
  },
  {
    id: 2,
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    year: 1880,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 824,
    callNo: "PG3326.B7",
    status: "Available",
    available: true,
    bg: "#3a2420",
    accent: "#e4b768",
    motif: "star",
    excerpt: "A sweeping family drama exploring faith, free will, reason, and patricide.",
    synopsis: "Dostoevsky's culminating masterpiece follows the passionate Dmitri, the rationalist Ivan, and the spiritual novice Alyosha as their fractured relationship with their father Fyodor leads to murder and a profound courtroom reckoning."
  },
  {
    id: 3,
    title: "Notes from Underground",
    author: "Fyodor Dostoevsky",
    year: 1864,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 136,
    callNo: "PG3326.Z3",
    status: "Available",
    available: true,
    bg: "#182233",
    accent: "#d8b679",
    motif: "orbit",
    excerpt: "The bitter confession of an isolated civil servant challenging utopian rationalism.",
    synopsis: "Written as the fractured diary of an unnamed retired civil servant, this landmark novella dismantles deterministic theories of human happiness and asserts the stubborn unpredictability of human free will."
  },
  {
    id: 4,
    title: "The Idiot",
    author: "Fyodor Dostoevsky",
    year: 1869,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 656,
    callNo: "PG3326.I3",
    status: "On Loan",
    available: false,
    bg: "#4f2733",
    accent: "#f0cf92",
    motif: "diamond",
    excerpt: "Prince Myshkin's radical innocence collides with a cynical, status-obsessed society.",
    synopsis: "Returning to Russia after years in a Swiss sanatorium, Prince Lev Myshkin embodies disarming honesty and compassion—qualities that provoke fascination, manipulation, and tragedy among Petersburg's elite."
  },
  {
    id: 5,
    title: "Demons (The Possessed)",
    author: "Fyodor Dostoevsky",
    year: 1872,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 768,
    callNo: "PG3326.B4",
    status: "Available",
    available: true,
    bg: "#221e22",
    accent: "#d8b26e",
    motif: "triangles",
    excerpt: "A piercing political tragedy examining ideological extremism in a provincial town.",
    synopsis: "Inspired by real 19th-century revolutionary conspiracies, Demons portrays how radical ideology destabilizes a quiet provincial town and destroys those caught in its wake."
  },
  {
    id: 6,
    title: "White Nights",
    author: "Fyodor Dostoevsky",
    year: 1848,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 96,
    callNo: "PG3326.B3",
    status: "Available",
    available: true,
    bg: "#28354d",
    accent: "#f5dfb0",
    motif: "moon",
    excerpt: "Four luminous nights of longing and fleeting connection along Saint Petersburg's canals.",
    synopsis: "A lonely dreamer encounters Nastenka beside a canal during Saint Petersburg's bright summer nights. Over four evenings, they share hopes, heartbreak, and an unforgettable moment of unselfish love."
  },
  {
    id: 7,
    title: "The Gambler",
    author: "Fyodor Dostoevsky",
    year: 1867,
    category: "dostoevsky",
    categoryLabel: "Dostoevsky",
    pages: 208,
    callNo: "PG3326.I4",
    status: "Available",
    available: true,
    bg: "#3d291d",
    accent: "#ecc986",
    motif: "wheel",
    excerpt: "Obsession at the roulette tables of Roulettenburg and unrequited devotion.",
    synopsis: "Dictated in just twenty-six days, Dostoevsky's semi-autobiographical novel follows tutor Alexei Ivanovich as aristocratic pride and roulette fever consume everyone around him."
  },
  {
    id: 8,
    title: "Anna Karenina",
    author: "Leo Tolstoy",
    year: 1878,
    category: "russian",
    categoryLabel: "Russian Masters",
    pages: 864,
    callNo: "PG3366.A6",
    status: "Available",
    available: true,
    bg: "#46232d",
    accent: "#ecc888",
    motif: "rings",
    excerpt: "Parallel portraits of tragic passion, aristocratic society, and quiet rural devotion.",
    synopsis: "Tolstoy contrasts Anna's doomed affair with Count Vronsky against Konstantin Levin's search for authentic family life, faith, and purpose in Imperial Russia."
  },
  {
    id: 9,
    title: "War and Peace",
    author: "Leo Tolstoy",
    year: 1869,
    category: "russian",
    categoryLabel: "Russian Masters",
    pages: 1225,
    callNo: "PG3366.V6",
    status: "Available",
    available: true,
    bg: "#26332c",
    accent: "#e6c687",
    motif: "star",
    excerpt: "Five aristocratic families navigate love, philosophy, and Napoleon's invasion of Russia.",
    synopsis: "Spanning ballrooms and battlefields from 1805 to 1820, Tolstoy weaves personal transformation with sweeping historical meditation."
  },
  {
    id: 10,
    title: "Fathers and Sons",
    author: "Ivan Turgenev",
    year: 1862,
    category: "russian",
    categoryLabel: "Russian Masters",
    pages: 244,
    callNo: "PG3421.O8",
    status: "Available",
    available: true,
    bg: "#2c352d",
    accent: "#dfbe82",
    motif: "branch",
    excerpt: "Generational tension erupts when young nihilist Bazarov visits a traditional estate.",
    synopsis: "Yevgeny Bazarov rejects art, tradition, and sentiment in favor of empirical science—until his own emotions test the limits of his philosophy."
  },
  {
    id: 11,
    title: "The Master and Margarita",
    author: "Mikhail Bulgakov",
    year: 1967,
    category: "russian",
    categoryLabel: "Russian Masters",
    pages: 384,
    callNo: "PG3476.B78",
    status: "On Loan",
    available: false,
    bg: "#271d33",
    accent: "#e4c27f",
    motif: "star",
    excerpt: "Satire, supernatural chaos, and enduring love collide in 1930s Moscow.",
    synopsis: "When Professor Woland and his retinue arrive in Moscow, literary bureaucrats are turned upside down while Margarita risks everything to rescue the Master and his suppressed novel."
  },
  {
    id: 12,
    title: "Dead Souls",
    author: "Nikolai Gogol",
    year: 1842,
    category: "russian",
    categoryLabel: "Russian Masters",
    pages: 432,
    callNo: "PG3333.M4",
    status: "Available",
    available: true,
    bg: "#332924",
    accent: "#e5c17d",
    motif: "diamond",
    excerpt: "A razor-sharp comic picaresque across provincial Russia.",
    synopsis: "Clever schemer Pavel Chichikov travels from estate to estate buying the deeds to deceased serfs in an unforgettable satire of greed and vanity."
  },
  {
    id: 13,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    category: "european",
    categoryLabel: "World Classics",
    pages: 432,
    callNo: "PR4034.P7",
    status: "Available",
    available: true,
    bg: "#59323d",
    accent: "#f3d49b",
    motif: "rings",
    excerpt: "Wit, social manners, and self-discovery in Regency England.",
    synopsis: "Elizabeth Bennet and Fitzwilliam Darcy must overcome initial misjudgment, class pride, and family scandal before recognizing their mutual respect and affection."
  },
  {
    id: 14,
    title: "Frankenstein",
    author: "Mary Shelley",
    year: 1818,
    category: "european",
    categoryLabel: "World Classics",
    pages: 280,
    callNo: "PR5397.F7",
    status: "Available",
    available: true,
    bg: "#1b2629",
    accent: "#eed095",
    motif: "bolt",
    excerpt: "Ambition, creation, and moral responsibility in the foundational gothic science novel.",
    synopsis: "Victor Frankenstein animates a sentient being in his laboratory, only to abandon his creation—sparking a tragic pursuit across Europe and the Arctic."
  },
  {
    id: 15,
    title: "Wuthering Heights",
    author: "Emily Brontë",
    year: 1847,
    category: "european",
    categoryLabel: "World Classics",
    pages: 416,
    callNo: "PR4172.W7",
    status: "Available",
    available: true,
    bg: "#2e2933",
    accent: "#e5c384",
    motif: "moors",
    excerpt: "Obsession and haunting memory across two generations on the Yorkshire moors.",
    synopsis: "Set on the windswept Yorkshire moors, the destructive bond between Heathcliff and Catherine Earnshaw echoes across generations at Thrushcross Grange and Wuthering Heights."
  },
  {
    id: 16,
    title: "Les Misérables",
    author: "Victor Hugo",
    year: 1862,
    category: "european",
    categoryLabel: "World Classics",
    pages: 1463,
    callNo: "PQ2286.A4",
    status: "Available",
    available: true,
    bg: "#1f2a38",
    accent: "#ebd098",
    motif: "arch",
    excerpt: "Justice, mercy, and revolution in nineteenth-century France.",
    synopsis: "Former convict Jean Valjean seeks moral redemption while pursued relentlessly by Inspector Javert across Paris barricades and cathedrals."
  }
];

function buildArtworkSVG(book) {
  let shape = "";
  if (book.motif === "arch") {
    shape = `<circle cx="130" cy="88" r="46" fill="none" stroke="${book.accent}" stroke-width="1.5" />
             <path d="M92,128 Q130,52 168,128" fill="none" stroke="${book.accent}" stroke-width="2.2" />`;
  } else if (book.motif === "star") {
    shape = `<circle cx="130" cy="88" r="46" fill="none" stroke="${book.accent}" stroke-width="1.6" />
             <polygon points="130,46 136,82 172,88 136,94 130,130 124,94 88,88 124,82" fill="${book.accent}" />`;
  } else if (book.motif === "orbit") {
    shape = `<circle cx="130" cy="88" r="46" fill="none" stroke="${book.accent}" stroke-width="1.4" />
             <circle cx="130" cy="88" r="26" fill="none" stroke="${book.accent}" stroke-width="1.1" />
             <circle cx="130" cy="88" r="6" fill="${book.accent}" />`;
  } else if (book.motif === "diamond") {
    shape = `<polygon points="130,44 166,88 130,132 94,88" fill="none" stroke="${book.accent}" stroke-width="2" />
             <circle cx="130" cy="88" r="16" fill="none" stroke="${book.accent}" stroke-width="1.5" />`;
  } else if (book.motif === "triangles") {
    shape = `<polygon points="130,44 170,122 90,122" fill="none" stroke="${book.accent}" stroke-width="1.8" />
             <polygon points="130,132 170,54 90,54" fill="none" stroke="${book.accent}" stroke-width="1.2" />`;
  } else if (book.motif === "moon") {
    shape = `<path d="M138,52 A34,34 0 1,0 138,120 A26,26 0 1,1 138,52 Z" fill="${book.accent}" />`;
  } else if (book.motif === "wheel") {
    shape = `<circle cx="130" cy="88" r="44" fill="none" stroke="${book.accent}" stroke-width="1.8" />
             <line x1="130" y1="44" x2="130" y2="132" stroke="${book.accent}" stroke-width="1.4" />
             <line x1="86" y1="88" x2="174" y2="88" stroke="${book.accent}" stroke-width="1.4" />`;
  } else if (book.motif === "rings") {
    shape = `<circle cx="114" cy="88" r="30" fill="none" stroke="${book.accent}" stroke-width="1.8" />
             <circle cx="146" cy="88" r="30" fill="none" stroke="${book.accent}" stroke-width="1.8" />`;
  } else if (book.motif === "branch") {
    shape = `<line x1="130" y1="45" x2="130" y2="132" stroke="${book.accent}" stroke-width="2" />
             <path d="M130,68 C108,58 98,74 130,86 C162,74 152,58 130,68 Z" fill="none" stroke="${book.accent}" stroke-width="1.6" />`;
  } else if (book.motif === "bolt") {
    shape = `<polyline points="136,42 114,88 134,88 118,134" fill="none" stroke="${book.accent}" stroke-width="2.4" stroke-linejoin="round" />
             <circle cx="130" cy="88" r="46" fill="none" stroke="${book.accent}" stroke-width="1.2" />`;
  } else {
    shape = `<path d="M68,125 Q102,72 132,108 T194,76" fill="none" stroke="${book.accent}" stroke-width="2" />
             <circle cx="174" cy="58" r="10" fill="none" stroke="${book.accent}" stroke-width="1.4" />`;
  }

  return `
    <svg viewBox="0 0 260 165" role="img" aria-hidden="true">
      <rect width="260" height="165" fill="${book.bg}" />
      ${shape}
      <text x="130" y="27" text-anchor="middle" fill="${book.accent}" font-family="Georgia, serif" font-size="11" letter-spacing="3">${book.year}</text>
    </svg>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const bookGrid = document.getElementById("book-grid");
  const searchInput = document.getElementById("book-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const resultsStatus = document.getElementById("results-status");
  const emptyState = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const savedCountEl = document.getElementById("saved-count");

  const modal = document.getElementById("book-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalSynopsis = document.getElementById("modal-synopsis");
  const modalStatus = document.getElementById("modal-status");
  const modalBookmarkBtn = document.getElementById("modal-bookmark-btn");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDoneBtn = document.getElementById("modal-done-btn");

  const toggleFontBtn = document.getElementById("toggle-font");
  const toggleContrastBtn = document.getElementById("toggle-contrast");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  let activeFilter = "all";
  let searchQuery = "";
  let savedIds = new Set(JSON.parse(localStorage.getItem("raziel_saved_books") || "[]"));
  let activeModalBookId = null;
  let lastTriggerEl = null;

  function persistSaved() {
    localStorage.setItem("raziel_saved_books", JSON.stringify([...savedIds]));
    savedCountEl.textContent = savedIds.size;
  }

  function toggleSaved(bookId) {
    if (savedIds.has(bookId)) {
      savedIds.delete(bookId);
    } else {
      savedIds.add(bookId);
    }
    persistSaved();
    renderCatalogue();
    if (activeModalBookId === bookId) {
      updateModalBookmarkText(bookId);
    }
  }

  function updateModalBookmarkText(bookId) {
    const isSaved = savedIds.has(bookId);
    modalBookmarkBtn.textContent = isSaved ? "Saved in Reading List" : "Save to Reading List";
    modalBookmarkBtn.setAttribute("aria-pressed", String(isSaved));
  }

  function openBookModal(bookId, triggerEl) {
    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) return;

    activeModalBookId = book.id;
    lastTriggerEl = triggerEl || document.activeElement;

    modalBadge.textContent = `${book.author} • ${book.year}`;
    modalTitle.textContent = book.title;
    modalMeta.textContent = `${book.categoryLabel} • ${book.pages} Pages • Call No. ${book.callNo}`;
    modalSynopsis.textContent = book.synopsis;
    modalStatus.textContent = `Status: ${book.status}`;
    modalStatus.className = `status ${book.available ? "available" : "checked-out"}`;
    updateModalBookmarkText(book.id);

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    modalCloseBtn.focus();
  }

  function closeBookModal() {
    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
    if (lastTriggerEl) {
      lastTriggerEl.focus();
    }
  }

  function renderCatalogue() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = BOOKS.filter((book) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "saved" && savedIds.has(book.id)) ||
        book.category === activeFilter;

      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        String(book.year).includes(query) ||
        book.excerpt.toLowerCase().includes(query);

      return matchesFilter && matchesQuery;
    });

    bookGrid.innerHTML = filtered
      .map((book) => {
        const isSaved = savedIds.has(book.id);
        return `
          <article class="book-card">
            <button type="button" class="card-art-btn" data-open-id="${book.id}" aria-label="Inspect ${book.title} by ${book.author}">
              ${buildArtworkSVG(book)}
            </button>
            <div class="card-body">
              <div class="card-top-row">
                <span class="genre-badge">${book.categoryLabel}</span>
                <button type="button" class="bookmark-btn" data-save-id="${book.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove" : "Save"} ${book.title} in reading list">
                  ${isSaved ? "Saved" : "+ Save"}
                </button>
              </div>
              <h3>
                <button type="button" class="title-inspect-btn" data-open-id="${book.id}">${book.title}</button>
              </h3>
              <p class="author">${book.author} (${book.year})</p>
              <p class="excerpt">${book.excerpt}</p>
              <div class="card-footer">
                <span class="status ${book.available ? "available" : "checked-out"}">${book.status}</span>
                <button type="button" class="detail-btn" data-open-id="${book.id}">Inspect &rarr;</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    emptyState.hidden = filtered.length > 0;
    resultsStatus.textContent = `Showing ${filtered.length} of ${BOOKS.length} classic books.`;
  }

  bookGrid.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-id]");
    if (openBtn) {
      openBookModal(Number(openBtn.dataset.openId), openBtn);
      return;
    }
    const saveBtn = e.target.closest("[data-save-id]");
    if (saveBtn) {
      toggleSaved(Number(saveBtn.dataset.saveId));
    }
  });

  document.querySelectorAll("[data-book-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBookModal(Number(btn.dataset.bookId), btn);
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-pressed", String(isCurrent));
      });
      renderCatalogue();
    });
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    clearSearchBtn.hidden = searchQuery.length === 0;
    renderCatalogue();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.hidden = true;
    searchInput.focus();
    renderCatalogue();
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.hidden = true;
    activeFilter = "all";
    filterButtons.forEach((b) => {
      const isAll = b.dataset.filter === "all";
      b.classList.toggle("active", isAll);
      b.setAttribute("aria-pressed", String(isAll));
    });
    renderCatalogue();
  });

  modalBookmarkBtn.addEventListener("click", () => {
    if (activeModalBookId !== null) {
      toggleSaved(activeModalBookId);
    }
  });

  modalCloseBtn.addEventListener("click", closeBookModal);
  modalDoneBtn.addEventListener("click", closeBookModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeBookModal();
  });

  toggleFontBtn.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("large-text");
    toggleFontBtn.setAttribute("aria-pressed", String(enabled));
  });

  toggleContrastBtn.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("high-contrast");
    toggleContrastBtn.setAttribute("aria-pressed", String(enabled));
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !email || !message) {
      formFeedback.textContent = "Please complete your name, email, and message before sending.";
      formFeedback.style.color = "#854708";
      return;
    }

    formFeedback.textContent = `Thank you, ${name}. Your inquiry has been logged for Jasmine Raziel's archive desk.`;
    formFeedback.style.color = "#14532d";
    contactForm.reset();
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const targetId = anchor.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        resultsStatus.textContent = `Navigated to ${targetEl.querySelector("h1, h2, h3")?.textContent || targetId}.`;
      }
    });
  });

  persistSaved();
  renderCatalogue();
});