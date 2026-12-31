// ── results.js ───────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {

  const raw = sessionStorage.getItem("quizResult");
  if (!raw) {
    window.location.href = "../index.html";
    return;
  }

  const result = JSON.parse(raw);
  const { questions, userAnswers, correct, incorrect, unanswered, total, pct, totalTime, category, difficulty } = result;

  // ── Score ring ──────────────────────────────────────────────────────────
  const ring = document.getElementById("scoreRing");
  const scoreLabel = document.getElementById("scoreLabel");
  const scoreSubLabel = document.getElementById("scoreSubLabel");

  if (ring) {
    const circumference = 2 * Math.PI * 52; // r=52
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
    // Animate
    setTimeout(() => {
      ring.style.transition = "stroke-dashoffset 1.4s ease-out";
      ring.style.strokeDashoffset = circumference - (pct / 100) * circumference;
      // Color by score
      ring.style.stroke = pct >= 80 ? "#4CAF50" : pct >= 50 ? "#8875D8" : "#F44336";
    }, 200);
  }
  if (scoreLabel) {
    let val = 0;
    const t = setInterval(() => {
      val = Math.min(val + 2, pct);
      scoreLabel.textContent = val + "%";
      if (val >= pct) clearInterval(t);
    }, 20);
  }
  if (scoreSubLabel) scoreSubLabel.textContent = `${correct} / ${total} correct`;

  // ── Encouraging message ────────────────────────────────────────────────
  const msgEl = document.getElementById("encourageMsg");
  if (msgEl) {
    if (pct === 100) msgEl.textContent = "🏆 Perfect Score! You're a genius!";
    else if (pct >= 80) msgEl.textContent = "🌟 Excellent work! Outstanding performance!";
    else if (pct >= 60) msgEl.textContent = "👍 Great effort! You really know your stuff!";
    else if (pct >= 40) msgEl.textContent = "📚 Keep learning — you're making great progress!";
    else msgEl.textContent = "💪 Don't give up! Every attempt makes you smarter!";
  }

  // ── Stat cards ─────────────────────────────────────────────────────────
  const statsMap = {
    resCorrect:   correct,
    resIncorrect: incorrect,
    resUnanswered: unanswered,
    resTotal:     total,
    resAccuracy:  pct + "%",
    resTime:      formatTime(totalTime),
    resDifficulty: difficulty === "All" ? "Mixed" : difficulty,
    resCategory:  category === "All" ? "Mixed" : category
  };
  Object.entries(statsMap).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  // ── Explanation panel ──────────────────────────────────────────────────
  const explanationsEl = document.getElementById("explanations");
  if (explanationsEl) {
    questions.forEach((q, i) => {
      const ua   = userAnswers[i];
      const isCorrect = ua === q.correctAnswer;
      const isSkipped = ua === null;

      const item = document.createElement("div");
      item.className = "exp-item " + (isSkipped ? "exp-skip" : isCorrect ? "exp-correct" : "exp-wrong");
      item.innerHTML = `
        <div class="exp-header">
          <span class="exp-num">Q${i + 1}</span>
          <span class="exp-status">${isSkipped ? "⏭ Skipped" : isCorrect ? "✅ Correct" : "❌ Incorrect"}</span>
        </div>
        <p class="exp-question">${q.question}</p>
        <div class="exp-answers">
          ${!isSkipped ? `<div class="exp-your"><span class="exp-pill ${isCorrect ? 'pill-green' : 'pill-red'}">Your answer: ${ua}</span></div>` : ''}
          <div class="exp-correct-ans"><span class="exp-pill pill-green">Correct: ${q.correctAnswer}</span></div>
        </div>
        <p class="exp-explanation"><strong>💡 Explanation:</strong> ${q.explanation}</p>
      `;
      explanationsEl.appendChild(item);
    });
  }

  // ── Show/hide explanations toggle ─────────────────────────────────────
  const toggleExp = document.getElementById("toggleExplanations");
  const expSection = document.getElementById("explanationSection");
  if (toggleExp && expSection) {
    toggleExp.addEventListener("click", () => {
      const hidden = expSection.classList.toggle("hidden");
      toggleExp.textContent = hidden ? "📖 View Answer Explanations" : "🔼 Hide Explanations";
      if (!hidden) expSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // ── Save to leaderboard prompt ─────────────────────────────────────────
  const saveBtn = document.getElementById("saveScoreBtn");
  const saveModal = document.getElementById("saveModal");
  const saveForm  = document.getElementById("saveForm");
  const playerNameInput = document.getElementById("playerName");
  const closeModal = document.getElementById("closeSaveModal");

  if (saveBtn) {
    saveBtn.addEventListener("click", () => saveModal?.classList.remove("hidden"));
  }
  if (closeModal) {
    closeModal.addEventListener("click", () => saveModal?.classList.add("hidden"));
  }
  if (saveForm) {
    saveForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = playerNameInput?.value.trim() || "Anonymous";
      saveToLeaderboard(name, result);
      saveModal?.classList.add("hidden");
      showToast("Score saved to leaderboard! 🎉", "success");
      if (saveBtn) { saveBtn.textContent = "✅ Saved!"; saveBtn.disabled = true; }
    });
  }

  // ── Buttons ────────────────────────────────────────────────────────────
  document.getElementById("restartBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem("quizResult");
    window.location.href = "quiz.html";
  });
  document.getElementById("homeBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem("quizResult");
    window.location.href = "../index.html";
  });
  document.getElementById("leaderboardBtn")?.addEventListener("click", () => {
    window.location.href = "leaderboard.html";
  });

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

// ── Leaderboard helpers ───────────────────────────────────────────────────
function saveToLeaderboard(name, result) {
  const board = JSON.parse(localStorage.getItem("brainwaveLeaderboard") || "[]");
  board.push({
    name,
    score:      result.correct,
    total:      result.total,
    pct:        result.pct,
    difficulty: result.difficulty === "All" ? "Mixed" : result.difficulty,
    category:   result.category === "All" ? "Mixed" : result.category,
    time:       result.totalTime,
    date:       result.date || new Date().toISOString()
  });
  // Sort: highest pct first, then shortest time
  board.sort((a, b) => b.pct - a.pct || a.time - b.time);
  localStorage.setItem("brainwaveLeaderboard", JSON.stringify(board.slice(0, 50)));
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.className = "toast show toast-" + type;
  setTimeout(() => toast.classList.remove("show"), 3500);
}
