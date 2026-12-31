// ── quiz.js  (Quiz setup + quiz-taking page) ─────────────────────────────

document.addEventListener("DOMContentLoaded", () => {

  // ── View references ───────────────────────────────────────────────────
  const setupView  = document.getElementById("setupView");
  const quizView   = document.getElementById("quizView");
  const loadingView = document.getElementById("loadingView");

  // ── State ──────────────────────────────────────────────────────────────
  let questions    = [];
  let currentIndex = 0;
  let userAnswers  = [];   // array of answer strings (or null)
  let timerInterval = null;
  let timeLeft     = 30;
  let totalTime    = 0;
  let totalTimer   = null;
  let quizStarted  = false;

  // ── Setup form elements ───────────────────────────────────────────────
  const categoryBtns   = document.querySelectorAll(".cat-filter-btn");
  const diffBtns       = document.querySelectorAll(".diff-btn");
  const countBtns      = document.querySelectorAll(".count-btn");
  const startBtn       = document.getElementById("startQuizBtn");
  const setupSummary   = document.getElementById("setupSummary");

  let selectedCategory   = sessionStorage.getItem("selectedCategory") || "All";
  let selectedDifficulty = "All";
  let selectedCount      = 10;

  // Pre-select category from home page
  categoryBtns.forEach(btn => {
    if (btn.dataset.category === selectedCategory) btn.classList.add("active");
    btn.addEventListener("click", () => {
      categoryBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.category;
      updateSummary();
    });
  });

  diffBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      diffBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedDifficulty = btn.dataset.diff;
      updateSummary();
    });
  });

  countBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      countBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCount = parseInt(btn.dataset.count, 10);
      updateSummary();
    });
  });

  function updateSummary() {
    if (!setupSummary) return;
    const available = getFilteredQuestions(selectedCategory, selectedDifficulty, selectedCount).length;
    const actual    = Math.min(selectedCount, available);
    setupSummary.innerHTML = `
      <span class="summary-pill">📂 ${selectedCategory === "All" ? "All Categories" : selectedCategory}</span>
      <span class="summary-pill">🎯 ${selectedDifficulty === "All" ? "All Levels" : selectedDifficulty}</span>
      <span class="summary-pill">❓ ${actual} Question${actual !== 1 ? "s" : ""}</span>
      <span class="summary-pill">⏱ 30s per question</span>
    `;
  }
  updateSummary();

  // ── Start Quiz ─────────────────────────────────────────────────────────
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      questions = getFilteredQuestions(selectedCategory, selectedDifficulty, selectedCount);
      if (questions.length === 0) {
        showToast("No questions match your selection. Try different filters.", "error");
        return;
      }
      userAnswers = new Array(questions.length).fill(null);
      showLoading().then(startQuiz);
    });
  }

  function showLoading() {
    return new Promise(resolve => {
      setupView.classList.add("hidden");
      loadingView.classList.remove("hidden");
      setTimeout(() => {
        loadingView.classList.add("hidden");
        resolve();
      }, 1200);
    });
  }

  function startQuiz() {
    quizView.classList.remove("hidden");
    quizStarted = true;
    currentIndex = 0;
    totalTime    = 0;
    startTotalTimer();
    renderQuestion();
  }

  // ── Question Rendering ─────────────────────────────────────────────────
  const questionNum     = document.getElementById("questionNum");
  const questionTotal   = document.getElementById("questionTotal");
  const progressBar     = document.getElementById("progressBar");
  const progressPct     = document.getElementById("progressPct");
  const questionText    = document.getElementById("questionText");
  const optionsContainer = document.getElementById("optionsContainer");
  const categoryBadge   = document.getElementById("quizCategory");
  const diffBadge       = document.getElementById("quizDiff");
  const timerEl         = document.getElementById("timerCount");
  const timerRing       = document.getElementById("timerRing");
  const prevBtn         = document.getElementById("prevBtn");
  const nextBtn         = document.getElementById("nextBtn");
  const submitBtn       = document.getElementById("submitQuizBtn");

  function renderQuestion() {
    const q   = questions[currentIndex];
    const num = currentIndex + 1;
    const total = questions.length;
    const pct = Math.round((num / total) * 100);

    // Header badges
    if (categoryBadge) categoryBadge.textContent = q.category;
    if (diffBadge) {
      diffBadge.textContent = q.difficulty;
      diffBadge.className = "diff-badge diff-" + q.difficulty.toLowerCase();
    }

    // Progress
    if (questionNum) questionNum.textContent = num;
    if (questionTotal) questionTotal.textContent = total;
    if (progressBar) progressBar.style.width = pct + "%";
    if (progressPct) progressPct.textContent = pct + "%";

    // Question
    if (questionText) {
      questionText.classList.add("fade-out");
      setTimeout(() => {
        questionText.textContent = q.question;
        questionText.classList.remove("fade-out");
        questionText.classList.add("fade-in");
        setTimeout(() => questionText.classList.remove("fade-in"), 300);
      }, 150);
    }

    // Options
    if (optionsContainer) {
      optionsContainer.classList.add("fade-out");
      setTimeout(() => {
        renderOptions(q);
        optionsContainer.classList.remove("fade-out");
        optionsContainer.classList.add("fade-in");
        setTimeout(() => optionsContainer.classList.remove("fade-in"), 300);
      }, 150);
    }

    // Navigation buttons
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.classList.toggle("hidden", currentIndex === total - 1);
    if (submitBtn) submitBtn.classList.toggle("hidden", currentIndex !== total - 1);

    // Timer
    resetTimer();
  }

  function renderOptions(q) {
    optionsContainer.innerHTML = "";
    q.options.forEach((opt, i) => {
      const label = document.createElement("label");
      label.className = "option-card";
      label.setAttribute("tabindex", "0");
      if (userAnswers[currentIndex] === opt) label.classList.add("selected");
      label.innerHTML = `
        <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
        <span class="opt-text">${opt}</span>
        <span class="opt-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg></span>
      `;
      label.addEventListener("click", () => selectAnswer(opt, label));
      label.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectAnswer(opt, label); }
      });
      optionsContainer.appendChild(label);
    });
  }

  function selectAnswer(opt, clickedLabel) {
    userAnswers[currentIndex] = opt;
    document.querySelectorAll(".option-card").forEach(l => l.classList.remove("selected"));
    clickedLabel.classList.add("selected");
  }

  // ── Navigation ─────────────────────────────────────────────────────────
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) { currentIndex--; renderQuestion(); }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentIndex < questions.length - 1) { currentIndex++; renderQuestion(); }
    });
  }
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const unanswered = userAnswers.filter(a => a === null).length;
      if (unanswered > 0) {
        showConfirm(
          `You have ${unanswered} unanswered question${unanswered > 1 ? "s" : ""}. Submit anyway?`,
          finishQuiz, null
        );
      } else {
        finishQuiz();
      }
    });
  }

  // ── Exit ───────────────────────────────────────────────────────────────
  const exitBtn = document.getElementById("exitQuizBtn");
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      if (quizStarted) {
        showConfirm("Exit the quiz? Your progress will be lost.", () => {
          stopAllTimers();
          window.location.href = "../index.html";
        }, null);
      } else {
        window.location.href = "../index.html";
      }
    });
  }

  // ── Timer ──────────────────────────────────────────────────────────────
  function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    renderTimer();
    timerInterval = setInterval(() => {
      timeLeft--;
      renderTimer();
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        // Auto-advance
        if (currentIndex < questions.length - 1) {
          currentIndex++;
          renderQuestion();
        } else {
          finishQuiz();
        }
      }
    }, 1000);
  }

  function renderTimer() {
    if (timerEl) {
      timerEl.textContent = timeLeft;
      timerEl.parentElement.className = "timer-wrap" +
        (timeLeft <= 10 ? " timer-warn" : "") +
        (timeLeft <= 5 ? " timer-danger" : "");
    }
    // SVG ring: circumference = 2π×18 ≈ 113
    if (timerRing) {
      const circumference = 113;
      const offset = circumference - (timeLeft / 30) * circumference;
      timerRing.style.strokeDashoffset = offset;
    }
  }

  function startTotalTimer() {
    clearInterval(totalTimer);
    totalTimer = setInterval(() => totalTime++, 1000);
  }

  function stopAllTimers() {
    clearInterval(timerInterval);
    clearInterval(totalTimer);
  }

  // ── Finish / save results ──────────────────────────────────────────────
  function finishQuiz() {
    stopAllTimers();
    quizStarted = false;

    const correct   = questions.reduce((acc, q, i) => acc + (userAnswers[i] === q.correctAnswer ? 1 : 0), 0);
    const incorrect = questions.reduce((acc, q, i) => acc + (userAnswers[i] !== null && userAnswers[i] !== q.correctAnswer ? 1 : 0), 0);
    const unanswered = userAnswers.filter(a => a === null).length;
    const pct = Math.round((correct / questions.length) * 100);

    const result = {
      questions,
      userAnswers,
      correct,
      incorrect,
      unanswered,
      total: questions.length,
      pct,
      totalTime,
      category: selectedCategory,
      difficulty: selectedDifficulty,
      date: new Date().toISOString()
    };

    sessionStorage.setItem("quizResult", JSON.stringify(result));
    window.location.href = "results.html";
  }

  // ── Mobile nav ─────────────────────────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const navMenu   = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      hamburger.classList.toggle("active");
    });
  }
});

// ── Shared modal helpers ──────────────────────────────────────────────────
function showConfirm(message, onYes, onNo) {
  const overlay = document.getElementById("confirmOverlay");
  const msg     = document.getElementById("confirmMsg");
  const yesBtn  = document.getElementById("confirmYes");
  const noBtn   = document.getElementById("confirmNo");
  if (!overlay) return onYes && onYes();
  msg.textContent = message;
  overlay.classList.remove("hidden");
  const cleanup = () => overlay.classList.add("hidden");
  yesBtn.onclick = () => { cleanup(); onYes && onYes(); };
  noBtn.onclick  = () => { cleanup(); onNo && onNo(); };
}

function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.className = "toast show toast-" + type;
  setTimeout(() => toast.classList.remove("show"), 3000);
}
