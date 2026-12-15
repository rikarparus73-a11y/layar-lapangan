import "./navbar.js";
import { getTeamsByLeague, searchTeams, badge } from "./sportsdb.js";
import { escapeHTML, loadingHTML, errorHTML } from "./utils.js";

const grid = document.getElementById("grid");
const statusEl = document.getElementById("status");
const heading = document.getElementById("heading");
const searchInput = document.getElementById("search");
const leagueSelect = document.getElementById("league");

function render(teams) {
  grid.innerHTML = teams.map((t) => `
    <div class="col">
      <a class="card h-100 hover-card text-center text-decoration-none p-3" href="/detail-klub.html?id=${encodeURIComponent(t.idTeam)}">
        ${badge(t)
          ? `<img src="${escapeHTML(badge(t))}/small" class="badge-img mx-auto" alt="Lencana ${escapeHTML(t.strTeam)}" loading="lazy" />`
          : `<div class="badge-img mx-auto d-flex align-items-center justify-content-center small text-secondary bg-body-secondary rounded">Tanpa lencana</div>`}
        <h2 class="h6 mt-2 mb-1">${escapeHTML(t.strTeam)}</h2>
        <p class="small text-secondary mb-0">${escapeHTML(t.strStadium || "Stadion belum tersedia")}</p>
        <p class="small text-secondary mb-0">${escapeHTML(t.strCountry || "")}${t.intFormedYear ? ", berdiri " + escapeHTML(t.intFormedYear) : ""}</p>
      </a>
    </div>`).join("");
}

let latest = 0; // hasil permintaan lama diabaikan

async function load(task, headingText) {
  const current = ++latest;
  heading.textContent = headingText;
  grid.innerHTML = "";
  statusEl.innerHTML = loadingHTML;
  try {
    const teams = await task();
    if (current !== latest) return;
    if (teams.length === 0) {
      statusEl.textContent = "Klub tidak ditemukan. Coba nama klub dalam bahasa Inggris. Dengan API gratis, pencarian hanya mencakup sebagian klub.";
      return;
    }
    statusEl.textContent = `${teams.length} klub ditemukan`;
    render(teams);
  } catch (err) {
    if (current !== latest) return;
    statusEl.innerHTML = errorHTML(`Gagal memuat data: ${err.message}`);
  }
}

function loadLeague() {
  const label = leagueSelect.options[leagueSelect.selectedIndex].text;
  load(() => getTeamsByLeague(leagueSelect.value), label);
}

let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  const q = searchInput.value.trim();
  timer = setTimeout(() => {
    if (!q) return loadLeague();
    load(() => searchTeams(q), `Hasil pencarian: "${q}"`);
  }, 600);
});

leagueSelect.addEventListener("change", () => { clearTimeout(timer); searchInput.value = ""; loadLeague(); });

loadLeague();
