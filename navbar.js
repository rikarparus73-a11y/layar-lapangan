// Dimuat oleh semua halaman: memasang Bootstrap, CSS kustom, dan navbar bersama
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../css/custom.css";

const path = location.pathname;
const section = path.includes("klub") ? "klub" : "film";

const link = (href, label, key) =>
  `<li class="nav-item"><a class="nav-link ${section === key ? "active fw-bold text-warning" : ""}" href="${href}" ${section === key ? 'aria-current="page"' : ""}>${label}</a></li>`;

document.getElementById("navbar").innerHTML = `
  <nav class="navbar navbar-expand-sm bg-body-tertiary border-bottom border-warning border-3">
    <div class="container">
      <a class="navbar-brand fw-bold text-warning" href="/index.html">Layar &amp; Lapangan</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Buka menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav ms-auto">
          ${link("/index.html", "Film", "film")}
          ${link("/klub.html", "Sepak Bola", "klub")}
        </ul>
      </div>
    </div>
  </nav>`;
