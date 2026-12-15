import "./navbar.js";
import { getMovie, IMG } from "./tmdb.js";
import { escapeHTML, errorHTML } from "./utils.js";

const statusEl = document.getElementById("status");
const detailEl = document.getElementById("detail");
const id = new URLSearchParams(location.search).get("id");

const minutes = (n) => (n ? `${Math.floor(n / 60)} jam ${n % 60} menit` : "");
const fail = (text) => { statusEl.innerHTML = errorHTML(text); };

async function init() {
  if (!id) return fail("Film tidak dipilih. Kembali ke daftar dan pilih salah satu film.");
  try {
    const m = await getMovie(id);
    document.title = `${m.title} – Layar & Lapangan`;

    const genres = (m.genres || []).map((g) => `<span class="badge rounded-pill text-bg-warning">${escapeHTML(g.name)}</span>`).join(" ");
    const cast = (m.credits?.cast || []).slice(0, 8)
      .map((c) => `<div class="col"><div class="border-start border-3 ps-2">${escapeHTML(c.name)}<small class="d-block text-secondary">${escapeHTML(c.character || "")}</small></div></div>`).join("");
    const director = (m.credits?.crew || []).find((c) => c.job === "Director");
    const trailer = (m.videos?.results || []).find((v) => v.site === "YouTube" && v.type === "Trailer");

    const backdrop = m.backdrop_path ? `style="background-image:url('${IMG}/w1280${m.backdrop_path}')"` : "";
    const poster = m.poster_path
      ? `<img src="${IMG}/w500${m.poster_path}" class="img-fluid rounded shadow-lg" alt="Poster ${escapeHTML(m.title)}" />` : "";

    detailEl.innerHTML = `
      <div class="hero" ${backdrop}><div class="hero-shade"></div></div>
      <div class="container hero-content">
        <a class="btn btn-outline-secondary btn-sm mb-3" href="/index.html">Kembali ke daftar film</a>
        <div class="row g-4">
          <div class="col-8 col-sm-5 col-md-4 mx-auto mx-md-0">${poster}</div>
          <div class="col-md-8 pt-md-4">
            <h1 class="display-5 fw-bold">${escapeHTML(m.title)}</h1>
            ${m.tagline ? `<p class="fst-italic text-secondary">${escapeHTML(m.tagline)}</p>` : ""}
            <p class="text-secondary">${escapeHTML((m.release_date || "").slice(0, 4))} · ${minutes(m.runtime)} · Rating ${m.vote_average ? m.vote_average.toFixed(1) : "-"} (${m.vote_count} suara)</p>
            <p>${genres}</p>
            <h2 class="h4 mt-4">Sinopsis</h2>
            <p class="readable">${escapeHTML(m.overview || "Sinopsis belum tersedia.")}</p>
            ${director ? `<p><strong>Sutradara:</strong> ${escapeHTML(director.name)}</p>` : ""}
            ${trailer ? `<a class="btn btn-warning" href="https://www.youtube.com/watch?v=${encodeURIComponent(trailer.key)}" target="_blank" rel="noopener">Tonton trailer di YouTube</a>` : ""}
          </div>
        </div>
        ${cast ? `<h2 class="h4 mt-4">Pemeran</h2><div class="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">${cast}</div>` : ""}
      </div>`;
    statusEl.hidden = true;
    detailEl.hidden = false;
  } catch (err) {
    fail(`Gagal memuat data: ${err.message}`);
  }
}

init();
