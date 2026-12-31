// ── leaderboard.js ───────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {

  renderLeaderboard();

  // ── Clear button ────────────────────────────────────────────────────────
  const clearBtn = document.getElementById("clearBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      showConfirm(
        "Clear all leaderboard data? This cannot be undone.",
        () => {
          localStorage.removeItem("brainwaveLeaderboard");
          renderLeaderboard();
          showToast("Leaderboard cleared.", "info");
        },
        null
      );
    });
  }

  // ── Filter / sort ────────────────────────────────────────────────────────
  const filterDiff = document.getElementById("filterDiff");
  if (filterDiff) {
    filterDiff.addEventListener("change", renderLeaderboard);
  }

  // ── Mobile nav ────────────────────────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const navMenu   = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      hamburger.classList.toggle("active");
    });
  }
});

function renderLeaderboard() {
  const tbody = document.getElementById("lbBody");
  const empty = document.getElementById("lbEmpty");
  const filterDiff = document.getElementById("filterDiff");
  if (!tbody) return;

  let board = JSON.parse(localStorage.getItem("brainwaveLeaderboard") || "[]");

  // Filter
  const diff = filterDiff?.value || "All";
  if (diff !== "All") board = board.filter(r => r.difficulty === diff);

  // Sort: pct desc, time asc
  board.sort((a, b) => b.pct - a.pct || a.time - b.time);

  // Top 10
  const top = board.slice(0, 10);

  tbody.innerHTML = "";
  if (top.length === 0) {
    if (empty) empty.classList.remove("hidden");
    return;
  }
  if (empty) empty.classList.add("hidden");

  top.forEach((entry, i) => {
    const rank = i + 1;
    const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank;
    const row = document.createElement("tr");
    row.className = i < 3 ? "top-row" : "";
    row.innerHTML = `
      <td class="rank-cell">${medal}</td>
      <td class="name-cell">${escapeHtml(entry.name)}</td>
      <td><span class="score-pill">${entry.score}/${entry.total}</span></td>
      <td><span class="pct-pill ${getPctClass(entry.pct)}">${entry.pct}%</span></td>
      <td><span class="diff-pill diff-${(entry.difficulty || 'mixed').toLowerCase()}">${entry.difficulty}</span></td>
      <td>${escapeHtml(entry.category || 'Mixed')}</td>
      <td>${formatTime(entry.time)}</td>
      <td>${formatDate(entry.date)}</td>
    `;
    tbody.appendChild(row);
  });
}

function getPctClass(pct) {
  if (pct >= 80) return "pct-high";
  if (pct >= 50) return "pct-mid";
  return "pct-low";
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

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
