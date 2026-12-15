export function escapeHTML(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export const loadingHTML = `<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Memuat data...`;

export const errorHTML = (text) => `<div class="alert alert-danger mb-0">${escapeHTML(text)}</div>`;
