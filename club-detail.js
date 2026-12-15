import "./navbar.js";
import { getTeam, getLastEvents, badge } from "./sportsdb.js";
import { escapeHTML, errorHTML } from "./utils.js";

const statusEl = document.getElementById("status");
const detailEl = document.getElementById("detail");
const id = new URLSearchParams(location.search).get("id");

const fact = (label, value) =>
  value ? `<div class="col"><div class="border-start border-3 border-success ps-2"><small class="text-secondary d-block">${label}</small>${escapeHTML(value)}</div></div>` : "";

function matches(events) {
  if (!events.length) return "";
  const rows = events.map((e) => `
    <li class="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2">
      <small class="text-secondary">${escapeHTML(e.dateEvent || "")}</small>
      <span>${escapeHTML(e.strHomeTeam)}</span>
      <span class="badge text-bg-success fs-6">${escapeHTML(e.intHomeScore ?? "-")} : ${escapeHTML(e.intAwayScore ?? "-")}</span>
      <span>${escapeHTML(e.strAwayTeam)}</span>
    </li>`).join("");
  return `<h2 class="h4 mt-4">Pertandingan terakhir</h2><ul class="list-group">${rows}</ul>`;
}

async function init() {
  if (!id) { statusEl.innerHTML = errorHTML("Klub tidak dipilih. Kembali ke daftar dan pilih salah satu klub."); return; }
  try {
    const t = await getTeam(id);
    if (!t) { statusEl.textContent = "Data klub tidak ditemukan."; return; }
    document.title = `${t.strTeam} – Layar & Lapangan`;

    let events = [];
    try { events = await getLastEvents(id); } catch { /* data tambahan, boleh gagal */ }

    const site = t.strWebsite
      ? `<a class="btn btn-success" href="https://${escapeHTML(t.strWebsite.replace(/^https?:\/\//, ""))}" target="_blank" rel="noopener">Kunjungi situs resmi</a>` : "";

    detailEl.innerHTML = `
      <a class="btn btn-outline-secondary btn-sm mb-3" href="/klub.html">Kembali ke daftar klub</a>
      <div class="d-flex flex-wrap align-items-center gap-4 mb-4">
        ${badge(t) ? `<img src="${escapeHTML(badge(t))}" class="badge-detail" alt="Lencana ${escapeHTML(t.strTeam)}" />` : ""}
        <div>
          <h1 class="display-5 fw-bold mb-1">${escapeHTML(t.strTeam)}</h1>
          <p class="text-secondary">${escapeHTML(t.strLeague || "")}</p>
          ${site}
        </div>
      </div>
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3 mb-4">
        ${fact("Negara", t.strCountry)}
        ${fact("Berdiri", t.intFormedYear)}
        ${fact("Stadion", t.strStadium)}
        ${fact("Lokasi", t.strStadiumLocation)}
        ${fact("Kapasitas", t.intStadiumCapacity && Number(t.intStadiumCapacity).toLocaleString("id-ID"))}
        ${fact("Julukan", t.strKeywords)}
      </div>
      <h2 class="h4">Tentang klub</h2>
      <p class="readable text-pre-line">${escapeHTML(t.strDescriptionEN || "Deskripsi belum tersedia.")}</p>
      ${matches(events)}`;
    statusEl.hidden = true;
    detailEl.hidden = false;
  } catch (err) {
    statusEl.innerHTML = errorHTML(`Gagal memuat data: ${err.message}`);
  }
}

init();
