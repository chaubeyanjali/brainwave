// ── main.js  (Home page logic) ───────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {

  // ── Render category cards ──────────────────────────────────────────────
  const grid = document.getElementById("categoryGrid");
  if (grid) {
    CATEGORIES.forEach(cat => {
      const count = quizQuestions.filter(q => q.category === cat.name).length;
      const card = document.createElement("div");
      card.className = "category-card";
      card.style.setProperty("--cat-color", cat.color);
      card.innerHTML = `
        <div class="cat-icon" style="background:${cat.color}20;">${cat.icon}</div>
        <h3 class="cat-name">${cat.name}</h3>
        <p class="cat-desc">${cat.description}</p>
        <span class="cat-count">${count} Questions</span>
        <button class="btn btn-cat" data-category="${cat.name}">Start Quiz</button>
      `;
      grid.appendChild(card);
    });

    // Category card buttons
    grid.addEventListener("click", e => {
      const btn = e.target.closest(".btn-cat");
      if (!btn) return;
      sessionStorage.setItem("selectedCategory", btn.dataset.category);
      window.location.href = "pages/quiz.html#setup";
    });
  }

  // ── Stats counters ─────────────────────────────────────────────────────
  const statEl = {
    questions: document.getElementById("statQuestions"),
    categories: document.getElementById("statCategories"),
    levels: document.getElementById("statLevels")
  };
  if (statEl.questions) animateCount(statEl.questions, quizQuestions.length);
  if (statEl.categories) animateCount(statEl.categories, CATEGORIES.length);
  if (statEl.levels) animateCount(statEl.levels, 3);

  // ── CTA buttons ────────────────────────────────────────────────────────
  const startBtns = document.querySelectorAll("[data-action='start-quiz']");
  startBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      sessionStorage.removeItem("selectedCategory");
      window.location.href = "pages/quiz.html#setup";
    });
  });

  const exploreBtns = document.querySelectorAll("[data-action='explore']");
  exploreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // ── Mobile nav toggle ──────────────────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const navMenu   = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      hamburger.classList.toggle("active");
    });
  }

  // ── Smooth-scroll nav links ────────────────────────────────────────────
  document.querySelectorAll("a[href^='#']").forEach(a => {
    a.addEventListener("click", e => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ── Intersection observer for reveal animations ────────────────────────
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("visible"));
  }
});

// ── Helpers ──────────────────────────────────────────────────────────────
function animateCount(el, target) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 30);
}
