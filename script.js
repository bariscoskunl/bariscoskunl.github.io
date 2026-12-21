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
      "N-Tier mimari ve gevşek bağlı yapı ile sürdürülebilir backend altyapısı, JWT tabanlı kimlik doğrulama ve yetkilendirme, AJAX ve Fetch API ile sayfa yenilenmeden çalışan dinamik yorum yapısı ve EF Core Code First ile modellenmiş ilişkisel veritabanı.",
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

// ===== TYPING EFFECT =====
const phraseTR = "Merhaba, Ben Barış, Yazılım Geliştiricisiyim.";
const phraseEN = "Hi, I'm Barış, a Software Developer.";

const textElementTR = document.getElementById("typing-text");
const textElementEN = document.getElementById("typing-text-en");

// Reserve the final height of the typed headline so content below doesn't jump
function reserveTypingHeight(element, phrase) {
  const box = element && element.closest(".typing-box");
  if (!box) return;
  element.textContent = phrase;
  box.style.minHeight = `${box.offsetHeight}px`;
  element.textContent = "";
}

function type(element, phrase, index = 0) {
  if (!element) return;

  if (index < phrase.length) {
    element.textContent += phrase.charAt(index);
    setTimeout(() => {
      type(element, phrase, index + 1);
    }, 70);
  }
}

// ===== BACKGROUND VIDEO (desktop only, lazy) =====
function shouldLoadVideo() {
  const conn = navigator.connection || {};
  const smallScreen = window.matchMedia("(max-width: 768px)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slowNet = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
  return !smallScreen && !reducedMotion && !slowNet;
}

function initVideoFadeIn() {
  const video = document.getElementById("bg-video");
  if (!video) return;

  // Mobile / save-data / reduced motion: keep the lightweight poster only
  if (!shouldLoadVideo() || !video.dataset.src) {
    video.removeAttribute("autoplay");
    video.classList.add("video-loaded");
    document.body.classList.add("video-ready");
    return;
  }

  const source = document.createElement("source");
  source.src = video.dataset.src;
  source.type = "video/mp4";
  video.appendChild(source);
  video.preload = "auto";
  video.load();
  const playPromise = video.play();
  if (playPromise) playPromise.catch(() => {});

  const onVideoReady = () => {
    video.classList.add("video-loaded");
    // Hide skeleton shimmer after video fades in
    setTimeout(() => {
      document.body.classList.add("video-ready");
    }, 1200);
  };

  // If video is already loaded (cached), fire immediately
  if (video.readyState >= 3) {
    onVideoReady();
  } else {
    video.addEventListener("canplaythrough", onVideoReady, { once: true });
    // Fallback: if canplaythrough never fires (e.g. mobile), use loadeddata
    video.addEventListener("loadeddata", () => {
      setTimeout(onVideoReady, 300);
    }, { once: true });
  }
}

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
      ? `<div class="p-cover"><img src="${project.image}" alt="${project.imageAlt || project.title}" width="800" height="450" loading="lazy" decoding="async" /></div>`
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

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    lastModalTrigger = document.activeElement;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
}

function restoreModalFocus() {
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
    lastModalTrigger.focus({ preventScroll: true });
  }
  lastModalTrigger = null;
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("is-open");
    document.body.style.overflow = "auto";
    restoreModalFocus();
  }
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
    closeModal(closeBtn.dataset.modalClose);
    return;
  }

  // Click on modal backdrop
  if (e.target.classList.contains("modal") && e.target.classList.contains("is-open")) {
    e.target.classList.remove("is-open");
    document.body.style.overflow = "auto";
    restoreModalFocus();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const openModals = document.querySelectorAll(".modal.is-open");
    if (!openModals.length) return;
    openModals.forEach((modal) => {
      modal.classList.remove("is-open");
    });
    document.body.style.overflow = "auto";
    restoreModalFocus();
  }
});

// ===== INTERSECTION OBSERVER (Scroll Animations) =====
let scrollObserver = null;

function initScrollAnimations() {
  const targets = document.querySelectorAll(
    ".about-grid, .feature-item, .p-card, .skill-group, .tech-badge, .stat-item, .contact-form-wrapper, .section-title, .section-slogan, .stats-row, .roadmap-item, .projects-grid, .projects-sub-title, .post-card, .contact-socials, .typing-box, .status-badge, .hero-cta, .hero-socials, .scroll-indicator"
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
function initNavTransitions() {
  const navLinks = document.querySelectorAll(
    '.nav-links a, .hero-cta a[href^="#"], .scroll-indicator, .back-to-top'
  );
  const contentArea = document.querySelector(".content-area");
  if (!contentArea) return;

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;

      e.preventDefault();

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      // Collect all animatable elements inside the target section (and the section itself)
      const animatables = [targetSection, ...targetSection.querySelectorAll(".animate-on-scroll")];

      // Reset their animation state
      animatables.forEach((el) => {
        el.classList.remove("is-visible");
      });

      // Scroll within content-area (not window)
      const targetOffset = targetSection.offsetTop;
      contentArea.scrollTo({ top: targetOffset, behavior: "smooth" });

      // Re-observe after scroll starts so IntersectionObserver triggers the fade-in
      setTimeout(() => {
        if (scrollObserver) {
          animatables.forEach((el) => {
            scrollObserver.observe(el);
          });
        }
      }, 300);
    });
  });
}

// ===== TOAST =====
function showToast(message) {
  // Remove existing toast if any
  const existingToast = document.querySelector(".toast-notification");
  if (existingToast) existingToast.remove();

  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.innerHTML = `${icon("circle-check")} ${message}`;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });
  });

  // Auto-hide after 2.5s
  setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ===== CONTACT FORM HANDLING (Formspree) =====
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const isEN = document.documentElement.lang === "en";
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn ? submitBtn.innerHTML : "";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Disable button & show loading
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `${icon("spinner", "icon-spin")} ${isEN ? "Sending..." : "Gönderiliyor..."}`;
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
            ? "✓ Message sent successfully!"
            : "✓ Mesajınız başarıyla gönderildi!"
        );
        form.reset();
      } else {
        showToast(
          isEN
            ? "✗ Failed to send. Please try again."
            : "✗ Gönderilemedi. Lütfen tekrar deneyin."
        );
      }
    } catch (error) {
      showToast(
        isEN
          ? "✗ Network error. Please try again."
          : "✗ Bağlantı hatası. Lütfen tekrar deneyin."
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
const navLinksAll = document.querySelectorAll(".nav-links a");
const contentAreaEl = document.querySelector(".content-area");

if (contentAreaEl) {
  contentAreaEl.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      // Ekranda hangi bölümün ağırlıklı olduğunu hesaplar
      if (contentAreaEl.scrollTop >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinksAll.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });
}

// ===== THEME TOGGLE (Dark/Light) =====
const themeToggleBtn = document.getElementById("theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function applyThemeUI(isLight) {
  if (themeToggleBtn) {
    const use = themeToggleBtn.querySelector("use");
    if (use) use.setAttribute("href", `${ICON_SPRITE}#${isLight ? "sun" : "moon"}`);
  }
  if (themeColorMeta) themeColorMeta.setAttribute("content", isLight ? "#f0f4fa" : "#0a0a12");
}

if (themeToggleBtn) {
  // Tema sınıfı <head> içindeki küçük script ile boyamadan önce uygulanır
  applyThemeUI(document.documentElement.classList.contains("light-theme"));

  themeToggleBtn.addEventListener("click", () => {
    const isLight = document.documentElement.classList.toggle("light-theme");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    applyThemeUI(isLight);
  });
}

// ===== MOBILE MENU — Scroll active nav into view =====
function initMobileNavScroll() {
  const navContainer = document.querySelector(".nav-links");
  if (!navContainer) return;

  // On nav click, scroll the clicked link into view within the horizontal nav
  navContainer.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link) {
      setTimeout(() => {
        link.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }, 100);
    }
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
  // Typing effect
  if (textElementTR) {
    reserveTypingHeight(textElementTR, phraseTR);
    type(textElementTR, phraseTR);
  }
  if (textElementEN) {
    reserveTypingHeight(textElementEN, phraseEN);
    type(textElementEN, phraseEN);
  }

  // Video fade-in
  initVideoFadeIn();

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

  // Mobile nav auto-scroll
  initMobileNavScroll();

  // Footer year & Medium posts
  initFooterYear();
  initMediumPosts();
});