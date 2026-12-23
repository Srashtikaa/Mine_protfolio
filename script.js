/* ==========================================================
   PERSONAL PORTFOLIO JAVASCRIPT — SRASHTIKA BARODE
   Clean, dependency-free vanilla JavaScript (ES6+)
   ========================================================== */

// Project details displayed inside the modal popup.
// EDIT: Paste your actual GitHub/Live Demo URLs from your CV when ready.
const PROJECTS_DATA = {
  "project-1": {
    title: "Industrial AI Dashboard – Predictive Maintenance",
    category: "AI / ML · Web",
    year: "Featured",
    bannerClass: "thumb-indigo",
    description:
      "Built a Python and Streamlit dashboard concept for industrial sensor monitoring and equipment-health visualization, with machine-learning-based failure-risk prediction.",
    highlights: [
      "Interactive industrial sensor monitoring and equipment-health visualization concept.",
      "Integrates machine-learning-based failure-risk prediction for predictive maintenance.",
      "Built with Python and Streamlit for accessible web-based exploration."
    ],
    tags: ["Python", "Streamlit", "Machine Learning", "Data Visualization"],
    github: "https://github.com/Srashtikaa/industrial-ai-app",
    demo: "https://industrial-ai-app-ygqwotz3rdtpcwwj3dobeb.streamlit.app/"
  },
  "project-2": {
    title: "Face Recognition Door Lock System",
    category: "Computer Vision · Electronics",
    year: "Prototype",
    bannerClass: "thumb-teal",
    description:
      "Created an OpenCV-based face-recognition and authentication prototype designed for an electronic access-control concept.",
    highlights: [
      "Uses OpenCV for face detection, recognition, and user authentication.",
      "Designed as an electronic access-control prototype bridging software and hardware.",
      "Explores practical security automation using computer vision."
    ],
    tags: ["OpenCV", "Computer Vision", "Authentication", "Access Control"],
    github: "",
    demo: ""
  },
  "project-3": {
    title: "Personal Voice Assistant",
    category: "Python · Automation",
    year: "Project",
    bannerClass: "thumb-violet",
    description:
      "Developed a Python-based voice-command assistant designed to automate basic tasks through voice interaction.",
    highlights: [
      "Processes spoken commands to trigger basic automated tasks.",
      "Provides a hands-free voice interaction workflow built in Python."
    ],
    tags: ["Python", "Voice Interaction", "Automation"],
    github: "",
    demo: ""
  },
  "project-4": {
    title: "Footstep Electricity Generator",
    category: "Electronics · Energy",
    year: "Demonstration",
    bannerClass: "thumb-slate",
    description:
      "Developed a piezoelectric energy-harvesting demonstration that converts mechanical pressure from footsteps into electrical energy.",
    highlights: [
      "Demonstrates piezoelectric transduction from mechanical footstep pressure to electrical output.",
      "Applies core electronics and instrumentation concepts to energy harvesting."
    ],
    tags: ["Piezoelectric", "Energy Harvesting", "Sensors & Transducers", "Electronics"],
    github: "",
    demo: ""
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initThemeToggle();
  initMobileNav();
  initScrollEffects();
  initScrollReveal();
  initTypingEffect();
  initSkillFilters();
  initProjectFilters();
  initProjectModal();
  initCopyButtons();
  initResumeButton();
  initContactForm();
});

/* -----------------------------
   Toast Notification Helper
------------------------------ */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3600);
}

/* -----------------------------
   1. Footer Year
------------------------------ */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* -----------------------------
   2. Light / Dark Theme Toggle
------------------------------ */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  const updateLabel = (theme) => {
    const next = theme === "dark" ? "light" : "dark";
    toggleBtn.setAttribute("aria-label", `Switch to ${next} mode`);
  };

  updateLabel(document.documentElement.getAttribute("data-theme") || "light");

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    updateLabel(next);

    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (e) {
      // Ignore storage errors in restricted contexts
    }
  });
}

/* -----------------------------
   3. Responsive Mobile Menu
------------------------------ */
function initMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const backdrop = document.getElementById("navBackdrop");
  if (!menuToggle || !navLinks || !backdrop) return;

  const setOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    navLinks.classList.toggle("open", isOpen);
    backdrop.classList.toggle("open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  backdrop.addEventListener("click", () => setOpen(false));

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980 && navLinks.classList.contains("open")) {
      setOpen(false);
    }
  });
}

/* -----------------------------
   4. Scroll Header, Progress & Active Nav
------------------------------ */
function initScrollEffects() {
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 16);
    }

    if (progressBar) {
      const percent = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
      progressBar.style.width = `${percent}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollY > 420);
    }

    const offset = scrollY + 140;
    let activeId = sections[0]?.id || "home";
    for (const section of sections) {
      if (offset >= section.offsetTop) {
        activeId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isMatch);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* -----------------------------
   5. Smooth Scroll Reveal
------------------------------ */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* -----------------------------
   6. Hero Role Typing Animation
------------------------------ */
function initTypingEffect() {
  const target = document.getElementById("typedRole");
  if (!target) return;

  const roles = (target.dataset.roles || "")
    .split("|")
    .map((r) => r.trim())
    .filter(Boolean);

  if (roles.length <= 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      target.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 40 : 68;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  };

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2100);
}

/* -----------------------------
   7. Skill Category Filter
------------------------------ */
function initSkillFilters() {
  const buttons = document.querySelectorAll("[data-skill-filter]");
  const cards = document.querySelectorAll(".skill-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.skillFilter;

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.skillCategory === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });
}

/* -----------------------------
   8. Project Category Filter
------------------------------ */
function initProjectFilters() {
  const buttons = document.querySelectorAll("[data-project-filter]");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.projectFilter;

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });
}

/* -----------------------------
   9. Project Details Modal
------------------------------ */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  const banner = document.getElementById("modalBanner");
  const categoryEl = document.getElementById("modalCategory");
  const yearEl = document.getElementById("modalYear");
  const titleEl = document.getElementById("modalTitle");
  const descEl = document.getElementById("modalDescription");
  const highlightsEl = document.getElementById("modalHighlights");
  const tagsEl = document.getElementById("modalTags");
  const actionsEl = document.getElementById("modalActions");
  const githubEl = document.getElementById("modalGithub");
  const demoEl = document.getElementById("modalDemo");

  if (!modal || !closeBtn) return;

  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const project = PROJECTS_DATA[projectId];
    if (!project) return;

    lastFocusedEl = document.activeElement;

    banner.className = `modal-banner ${project.bannerClass}`;
    categoryEl.textContent = project.category;
    yearEl.textContent = project.year || "";
    titleEl.textContent = project.title;
    descEl.textContent = project.description;

    highlightsEl.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    tagsEl.innerHTML = "";
    project.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    const hasGithub = Boolean(project.github);
    const hasDemo = Boolean(project.demo);

    githubEl.style.display = hasGithub ? "inline-flex" : "none";
    if (hasGithub) {
      githubEl.href = project.github;
      githubEl.target = "_blank";
      githubEl.rel = "noopener noreferrer";
    }

    demoEl.style.display = hasDemo ? "inline-flex" : "none";
    if (hasDemo) {
      demoEl.href = project.demo;
      demoEl.target = "_blank";
      demoEl.rel = "noopener noreferrer";
    }

    actionsEl.style.display = hasGithub || hasDemo ? "flex" : "none";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll(".view-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.projectId));
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* -----------------------------
   10. Copy Email & Phone Buttons
------------------------------ */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    const labelSpan = btn.querySelector("span");

    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      const kind = btn.dataset.copyLabel || "value";
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        btn.classList.add("copied");
        if (labelSpan) labelSpan.textContent = "Copied";
        showToast(`Copied ${kind}: ${value}`);

        setTimeout(() => {
          btn.classList.remove("copied");
          if (labelSpan) labelSpan.textContent = "Copy";
        }, 2200);
      } catch (e) {
        showToast(`${value}`);
      }
    });
  });
}

/* -----------------------------
   11. Resume Download Feedback
------------------------------ */
function initResumeButton() {
  document.querySelectorAll('a[href="assets/resume.pdf"]').forEach((link) => {
    link.addEventListener("click", () => {
      showToast("Downloading Srashtika Barode's resume (PDF)...");
    });
  });
}

/* -----------------------------
   13. Contact Form Validation
------------------------------ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("senderName"),
      error: document.getElementById("nameError"),
      validate: (val) => (val.length >= 2 ? "" : "Please enter your name (at least 2 characters).")
    },
    email: {
      input: document.getElementById("senderEmail"),
      error: document.getElementById("emailError"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? "" : "Please enter a valid email address."
    },
    subject: {
      input: document.getElementById("senderSubject"),
      error: document.getElementById("subjectError"),
      validate: (val) => (val.length >= 3 ? "" : "Please add a short subject.")
    },
    message: {
      input: document.getElementById("senderMessage"),
      error: document.getElementById("messageError"),
      validate: (val) =>
        val.length >= 10 ? "" : "Please write a message of at least 10 characters."
    }
  };

  const validateField = (field) => {
    const value = field.input.value.trim();
    const message = field.validate(value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", Boolean(message));
    return !message;
  };

  Object.values(fields).forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("invalid")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let allValid = true;
    Object.values(fields).forEach((field) => {
      if (!validateField(field)) {
        allValid = false;
      }
    });

    if (!allValid) {
      showToast("Please fix the highlighted fields and try again.");
      return;
    }

    const sender = fields.name.input.value.trim();
    form.reset();
    showToast(`Thanks, ${sender}! Message validated (demo form).`);
  });
}
