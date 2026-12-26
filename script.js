// ===== PROJECTS DATA (JSON-DRIVEN) =====
const projectsTR = [
  {
    id: "recipe",
    title: "RecipeShare",
    tag: ".NET 8",
    image: "assets/projects/recipeshare.svg",
    imageAlt: "RecipeShare arayüz illüstrasyonu",
    chips: ["Web API", "EF Core", "JWT", "AJAX", "N-Tier"],
    description: "Tarif paylaşımı, kullanıcı etkileşimi ve yorum süreçlerini yöneten Web API tabanlı platform.",
    modalTitle: "RecipeShare Detayları",
    tech: ".NET 8, ASP.NET Core Web API, ASP.NET Core MVC, Entity Framework Core, SQL Server, JWT, AJAX, Fetch API, N-Tier Architecture",
    features:
      "N-Tier mimari ve gevşek bağlı yapı ile sürdürülebilir backend altyapısı, JWT tabanlı kimlik doğrulama ve yetkilendirme, AJAX ve Fetch API ile sayfa yenilenmeden çalışan dinamik yorum yapısı ve EF Core Code First ile modellenmiş ilişkisel veri tabanı.",
    github: "https://github.com/bariscoskunl/RecipeShare",
    btnText: "GitHub'da İncele",
    detailBtnText: "Detayları Gör",
  },
  {
    id: "frej",
    title: "Restoran Yönetim Sistemi",
    tag: "ASP.NET Core",
    image: "assets/projects/restaurant.webp",
    imageAlt: "Restoran Yönetim Sistemi menü ekranı",
    chips: ["MVC", "Identity", "Repository", "EPPlus", "iTextSharp"],
    description: "Menü, ürün, sipariş, kullanıcı ve yönetici işlemlerini uçtan uca yöneten sistem.",
    modalTitle: "Restoran Yönetim Sistemi Detayları",
    tech: "ASP.NET Core 8, MVC, Entity Framework Core, SQL Server, Repository Pattern, Identity, Session, iTextSharp, EPPlus",
    features:
      "Repository Pattern ile geliştirilebilir backend mimarisi, iTextSharp ve EPPlus ile PDF ve Excel raporlama modülleri, Identity ile kullanıcı doğrulama/yetkilendirme ve Session tabanlı sepet-sipariş akışı.",
    github: "https://github.com/bariscoskunl/RestaurantApp",
    btnText: "GitHub'da İncele",
    detailBtnText: "Detayları Gör",
  },
];

const projectsEN = [
  {
    id: "recipe",
    title: "RecipeShare",
    tag: ".NET 8",
    image: "assets/projects/recipeshare.svg",
    imageAlt: "RecipeShare interface illustration",
    chips: ["Web API", "EF Core", "JWT", "AJAX", "N-Tier"],
    description: "Web API-based platform for sharing recipes, user interaction and comments.",
    modalTitle: "RecipeShare Details",
    tech: ".NET 8, ASP.NET Core Web API, ASP.NET Core MVC, Entity Framework Core, SQL Server, JWT, AJAX, Fetch API, N-Tier Architecture",
    features:
      "Maintainable backend built on N-Tier architecture with loose coupling, JWT-based authentication and authorization, a dynamic comment system powered by AJAX and the Fetch API without page reloads, and a relational database modeled with EF Core Code First.",
    github: "https://github.com/bariscoskunl/RecipeShare",
    btnText: "View on GitHub",
    detailBtnText: "View Details",
  },
  {
    id: "frej",
    title: "Restaurant Management System",
    tag: "ASP.NET Core",
    image: "assets/projects/restaurant.webp",
    imageAlt: "Restaurant Management System menu screen",
    chips: ["MVC", "Identity", "Repository", "EPPlus", "iTextSharp"],
    description: "End-to-end system for managing menus, products, orders, users and admin operations.",
    modalTitle: "Restaurant Management System Details",
    tech: "ASP.NET Core 8, MVC, Entity Framework Core, SQL Server, Repository Pattern, Identity, Session, iTextSharp, EPPlus",
    features:
      "Extensible backend architecture with the Repository Pattern, PDF and Excel reporting modules with iTextSharp and EPPlus, user authentication/authorization with Identity, and a Session-based cart and order flow.",
    github: "https://github.com/bariscoskunl/RestaurantApp",
    btnText: "View on GitHub",
    detailBtnText: "View Details",
  },
];

// ===== SVG ICON HELPER =====
const ICON_SPRITE = "assets/icons.svg";
function icon(name, extraClass = "") {
  return `<svg class="icon ${extraClass}" aria-hidden="true"><use href="${ICON_SPRITE}#${name}"></use></svg>`;
}

const isEnglishPage = document.documentElement.lang === "en";

// ===== RENDER PROJECTS FROM JSON =====
function renderProjects(projects, gridId) {
  const grid = document.getElementById(gridId);
  const modalsContainer = document.getElementById("modals-container");
  if (!grid || !modalsContainer) return;

  const isTR = !isEnglishPage;
  const closeLabel = isTR ? "Kapat" : "Close";

  projects.forEach((project, index) => {
    const chips = (project.chips || []).map((c) => `<li>${c}</li>`).join("");
    const cover = project.image
      ? `<div class="p-cover"><img src="${project.image}" alt="${project.imageAlt || project.title}" width="800" height="450" loading="lazy" decoding="async" /><span class="p-peek" aria-hidden="true">${isTR ? "İncele" : "Explore"} →</span></div>`
      : "";

    // Create card
    const card = document.createElement("article");
    card.className = "p-card";
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
      ${cover}
      <div class="p-body">
        <div class="p-header">
          <h3>${project.title}</h3>
          <span class="p-tag">${project.tag}</span>
        </div>
        <p>${project.description}</p>
        <ul class="p-chips" aria-label="${isTR ? "Teknolojiler" : "Technologies"}">${chips}</ul>
        <div class="p-actions">
          <button type="button" class="detail-btn" data-modal="modal-${project.id}">
            ${project.detailBtnText}
          </button>
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="p-gh" title="${project.btnText}" aria-label="${project.title}: ${project.btnText}">
            ${icon("github")}
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);

    // Create modal
    const modal = document.createElement("div");
    modal.id = `modal-${project.id}`;
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", `modal-${project.id}-title`);
    modal.innerHTML = `
      <div class="modal-content">
        <button type="button" class="close" data-modal-close="modal-${project.id}" aria-label="${closeLabel}">&times;</button>
        ${project.image ? `<img class="modal-cover" src="${project.image}" alt="" width="800" height="450" loading="lazy" decoding="async" />` : ""}
        <h2 id="modal-${project.id}-title">${project.modalTitle}</h2>
        <p><strong>${isTR ? "Teknolojiler" : "Technologies"}:</strong> ${project.tech}</p>
        <p><strong>${isTR ? "Özellikler" : "Features"}:</strong> ${project.features}</p>
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="cv-btn">
          ${icon("github")} ${project.btnText}
        </a>
      </div>
    `;
    modalsContainer.appendChild(modal);
  });
}

// ===== MODAL OPEN / CLOSE =====
let lastModalTrigger = null;
const pageContainer = document.querySelector(".main-container");

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  lastModalTrigger = document.activeElement;
  modal.classList.add("is-open");
  // Pencere açıkken arkadaki sayfa odaklanamaz, tıklanamaz ve kaydırılamaz
  if (pageContainer) pageContainer.inert = true;
  const closeBtn = modal.querySelector("[data-modal-close]");
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  if (pageContainer) pageContainer.inert = false;
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
    lastModalTrigger.focus({ preventScroll: true });
  }
  lastModalTrigger = null;
}

// Delegate click events for modals (handles dynamically created elements)
document.addEventListener("click", (e) => {
  // Detail button → open modal
  const detailBtn = e.target.closest(".detail-btn[data-modal]");
  if (detailBtn) {
    openModal(detailBtn.dataset.modal);
    return;
  }

  // Close button
  const closeBtn = e.target.closest("[data-modal-close]");
  if (closeBtn) {
    closeModal(document.getElementById(closeBtn.dataset.modalClose));
    return;
  }

  // Click on modal backdrop
  if (e.target.classList.contains("modal") && e.target.classList.contains("is-open")) {
    closeModal(e.target);
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal(document.querySelector(".modal.is-open"));
  }
});

// ===== INTERSECTION OBSERVER (Scroll Animations) =====
let scrollObserver = null;

function initScrollAnimations() {
  const targets = document.querySelectorAll(
    ".hero-visual, .about-grid, .feature-item, .p-card, .skill-group, .contact-form-wrapper, .section-title, .section-slogan, .stats-row, .roadmap-item, .projects-sub-title, .post-card, .contact-socials, .status-badge, .hero-title, .hero-lead, .hero-cta, .hero-socials"
  );

  targets.forEach((el) => el.classList.add("animate-on-scroll"));
  const contentArea = document.querySelector(".content-area");

  scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      root: contentArea || null,
      threshold: 0.05,
      rootMargin: "0px 0px -10px 0px",
    }
  );

  targets.forEach((el) => scrollObserver.observe(el));
}

// ===== NAV TRANSITION REPLAY =====
// Kaydırmayı ve adres çubuğunu tarayıcı yönetir (#bölüm, Geri tuşu, Ctrl+tık);
// burada yalnızca hedef bölümün belirme animasyonu yeniden başlatılır.
function initNavTransitions() {
  const navLinks = document.querySelectorAll(
    '.nav-links a, .hero-cta a[href^="#"], .back-to-top'
  );

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

      const targetSection = document.querySelector(link.getAttribute("href"));
      if (!targetSection || !scrollObserver) return;

      const animatables = targetSection.querySelectorAll(".animate-on-scroll");
      animatables.forEach((el) => {
        scrollObserver.unobserve(el);
        el.classList.remove("is-visible");
      });

      // Kaydırma başladıktan sonra yeniden izle
      setTimeout(() => {
        animatables.forEach((el) => scrollObserver.observe(el));
      }, 300);
    });
  });
}

// Geri / İleri tuşlarında da ilgili bölüme git (sayfa değil .content-area kayar)
function scrollToHash() {
  const target = document.getElementById(location.hash.slice(1) || "hero");
  if (target) target.scrollIntoView();
}
window.addEventListener("hashchange", scrollToHash);

// ===== TOAST =====
// Ekran okuyucular duyurabilsin diye canlı bölge sayfada baştan hazır durur
const toastRegion = document.createElement("div");
toastRegion.setAttribute("role", "status");
document.body.appendChild(toastRegion);

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.innerHTML = `${icon("circle-check")} ${message}`;
  toastRegion.replaceChildren(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });
  });

  // Auto-hide after 5s
  setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}

// ===== CONTACT FORM HANDLING (Formspree) =====
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const isEN = document.documentElement.lang === "en";
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.innerHTML : "";
  const formError = document.getElementById("form-error");
  const setError = (message) => {
    if (formError) formError.textContent = message;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setError("");

    // Disable button & show loading
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `${icon("spinner", "icon-spin")} ${isEN ? "Sending…" : "Gönderiliyor…"}`;
    }

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        showToast(
          isEN
            ? "Message sent successfully!"
            : "Mesajınız başarıyla gönderildi!"
        );
        form.reset();
      } else {
        setError(
          isEN
            ? "Your message was not sent. Try again, or message me on LinkedIn."
            : "Mesajınız gönderilemedi. Tekrar deneyin ya da LinkedIn'den yazın."
        );
      }
    } catch (error) {
      setError(
        isEN
          ? "Could not connect. Check your internet connection and try again."
          : "Bağlantı kurulamadı. İnternetinizi kontrol edip tekrar deneyin."
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  });
}

// ===== SCROLL SPY — Active Nav Link =====
const sections = document.querySelectorAll(".page-section");
const navList = document.querySelector(".nav-links");
const navLinksAll = document.querySelectorAll(".nav-links a");
const contentAreaEl = document.querySelector(".content-area");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeSectionId = "hero";

function setActiveNav(id) {
  if (!id || id === activeSectionId) return;
  activeSectionId = id;

  navLinksAll.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
    if (!isActive) {
      link.removeAttribute("aria-current");
      return;
    }
    link.setAttribute("aria-current", "location");

    // Mobilde yatay kayan menüde aktif bağlantıyı ortala
    const navRect = navList.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    navList.scrollBy({
      left: linkRect.left + linkRect.width / 2 - (navRect.left + navRect.width / 2),
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  });
}

function updateActiveNav() {
  let current = "";

  sections.forEach((section) => {
    // Ekranda hangi bölümün ağırlıklı olduğunu hesaplar
    if (contentAreaEl.scrollTop >= section.offsetTop - section.clientHeight / 3) {
      current = section.id;
    }
  });

  setActiveNav(current);
}

if (contentAreaEl) {
  contentAreaEl.addEventListener("scroll", updateActiveNav, { passive: true });
}

// ===== HEADER: kaydırınca küçülme + okuma ilerleme çizgisi =====
const siteHeader = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress span");

function updateHeader() {
  if (!contentAreaEl) return;
  const top = contentAreaEl.scrollTop;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", top > 16);
  if (progressBar) {
    const max = contentAreaEl.scrollHeight - contentAreaEl.clientHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(top / max, 1) : 0})`;
  }
}

// Menü, kaydırma çubuğu kadar daralan içerikle aynı hizada kalsın
function syncScrollbarWidth() {
  if (!contentAreaEl || !siteHeader) return;
  siteHeader.style.setProperty("--sbw", `${contentAreaEl.offsetWidth - contentAreaEl.clientWidth}px`);
}

if (contentAreaEl) {
  contentAreaEl.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("resize", syncScrollbarWidth);
  syncScrollbarWidth();
  updateHeader();
}

// ===== THEME TOGGLE (Light/Dark) =====
// Açık (kâğıt) tema varsayılan; koyu tema .dark-theme sınıfıyla gelir.
const themeToggleBtn = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyThemeUI(isDark) {
  if (themeToggleBtn) {
    const use = themeToggleBtn.querySelector("use");
    if (use) use.setAttribute("href", `${ICON_SPRITE}#${isDark ? "sun" : "moon"}`);
  }
  if (themeColorMeta) themeColorMeta.setAttribute("content", isDark ? "#171512" : "#F3EFE6");
}

if (themeToggleBtn) {
  // Tema sınıfı <head> içindeki küçük script ile boyamadan önce uygulanır
  applyThemeUI(document.documentElement.classList.contains("dark-theme"));

  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    applyThemeUI(isDark);
  });
}

// ===== TEKNOLOJİ ŞERİDİ: duraklat / başlat =====
function initMarqueeToggle() {
  const marquee = document.querySelector(".tech-marquee");
  const btn = document.querySelector(".marquee-toggle");
  if (!marquee || !btn) return;

  btn.addEventListener("click", () => {
    const isPaused = marquee.classList.toggle("is-paused");
    const label = isEnglishPage
      ? isPaused ? "Play animation" : "Pause animation"
      : isPaused ? "Animasyonu başlat" : "Animasyonu duraklat";
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.querySelector("use").setAttribute("href", `${ICON_SPRITE}#${isPaused ? "play" : "pause"}`);
  });
}

// ===== MEDIUM POSTS (RSS) =====
const MEDIUM_FEED = "https://medium.com/feed/@bariscoskun441";

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

async function initMediumPosts() {
  const container = document.getElementById("medium-posts");
  if (!container) return;

  try {
    const res = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(MEDIUM_FEED)}`
    );
    if (!res.ok) return;
    const data = await res.json();
    const items = (data.items || []).slice(0, 3);
    if (!items.length) return; // Yazı yoksa "Yakında" kartı kalır

    const locale = isEnglishPage ? "en-US" : "tr-TR";
    const readLabel = isEnglishPage ? "Read" : "Oku";

    container.innerHTML = items
      .map((item) => {
        const text = new DOMParser()
          .parseFromString(
            (item.description || item.content || "").replace(/<\/(p|h[1-6]|li|blockquote|figure)>/gi, " $&"),
            "text/html"
          )
          .body.textContent.replace(/\s+/g, " ").trim();
        const excerpt = text.length > 140 ? `${text.slice(0, 140).trim()}…` : text;
        const date = new Date((item.pubDate || "").replace(" ", "T"));
        const dateStr = isNaN(date) ? "" : date.toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
        const link = /^https:\/\/([a-z0-9-]+\.)*medium\.com\//i.test(item.link) ? item.link : "https://medium.com/@bariscoskun441";
        return `
          <a class="post-card is-visible" href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">
            <span class="post-meta">${escapeHTML(dateStr)}</span>
            <h3>${escapeHTML(item.title || "")}</h3>
            <p>${escapeHTML(excerpt)}</p>
            <span class="post-link">${readLabel} ${icon("arrow-up-right-from-square")}</span>
          </a>`;
      })
      .join("");
  } catch (err) {
    // Ağ hatasında varsayılan kart görünür kalır
  }
}

// ===== FOOTER YEAR =====
function initFooterYear() {
  document.querySelectorAll(".footer-year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

// ===== INIT ON LOAD =====
window.addEventListener("load", () => {
  // Render projects from JSON
  const gridTR = document.getElementById("projects-grid-tr");
  const gridEN = document.getElementById("projects-grid-en");
  if (gridTR) renderProjects(projectsTR, "projects-grid-tr");
  if (gridEN) renderProjects(projectsEN, "projects-grid-en");

  // Scroll animations (marks elements & starts observer)
  initScrollAnimations();

  // Nav transition replay (re-triggers animations on nav click)
  initNavTransitions();

  // Contact form (Formspree)
  initContactForm();

  // Marquee pause / play
  initMarqueeToggle();

  // Footer year & Medium posts
  initFooterYear();
  initMediumPosts();

  // Projeler sonradan eklendiği için #bölüm bağlantısıyla gelenleri yeniden hizala
  if (location.hash) scrollToHash();
  if (contentAreaEl) updateActiveNav();
});