import "./navbar.js";
import { getPopular, searchMovies, IMG } from "./tmdb.js";
import { escapeHTML, loadingHTML, errorHTML } from "./utils.js";

const grid = document.getElementById("grid");
const statusEl = document.getElementById("status");
const heading = document.getElementById("heading");
const form = document.getElementById("search-form");
const searchInput = document.getElementById("search");
const moreBtn = document.getElementById("more");

let query = "";
let page = 1;
let latest = 0; // hasil permintaan lama diabaikan
let timer;

function card(m) {
  const poster = m.poster_path
    ? `<img src="${IMG}/w342${m.poster_path}" class="card-img-top poster-img" alt="Poster ${escapeHTML(m.title)}" loading="lazy" />`
    : `<div class="poster-img d-flex align-items-center justify-content-center text-secondary bg-body-secondary p-3 text-center">Poster tidak tersedia</div>`;
  const year = m.release_date ? m.release_date.slice(0, 4) : "Tanpa tahun";
  const rating = m.vote_average ? m.vote_average.toFixed(1) : "-";
  return `
    <div class="col">
      <a class="card h-100 hover-card text-decoration-none" href="/detail-film.html?id=${m.id}">
        ${poster}
        <div class="card-body p-2">
          <h2 class="h6 card-title mb-1">${escapeHTML(m.title)}</h2>
          <p class="card-text small text-secondary mb-0">${year} <span class="badge text-bg-warning ms-1">${rating}</span></p>
        </div>
      </a>
    </div>`;
}

async function load(reset = true) {
  const current = ++latest;
  const nextPage = reset ? 1 : page + 1;
  if (reset) grid.innerHTML = "";
  moreBtn.hidden = true;
  statusEl.innerHTML = loadingHTML;
  try {
    const data = query ? await searchMovies(query, nextPage) : await getPopular(nextPage);
    if (current !== latest) return;
    page = nextPage;
    if (data.results.length === 0 && page === 1) {
      statusEl.textContent = `Film "${query}" tidak ditemukan. Coba kata kunci lain.`;
      return;
    }
    grid.insertAdjacentHTML("beforeend", data.results.map(card).join(""));
    statusEl.textContent = query ? `${data.total_results} film ditemukan` : "Menampilkan film yang sedang populer";
    moreBtn.hidden = page >= data.total_pages;
  } catch (err) {
    if (current !== latest) return;
    statusEl.innerHTML = errorHTML(`Gagal memuat data: ${err.message}`);
    moreBtn.hidden = reset; // kalau "muat lebih banyak" gagal, bisa dicoba lagi
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearTimeout(timer);
  query = searchInput.value.trim();
  heading.textContent = query ? `Hasil pencarian: "${query}"` : "Film populer";
  load(true);
});

searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => form.requestSubmit(), 500);
});

moreBtn.addEventListener("click", () => load(false));

load(true);
