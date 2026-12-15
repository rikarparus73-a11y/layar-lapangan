// TMDB API v3 (butuh API key di .env)
const BASE = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const IMG = "https://image.tmdb.org/t/p";

async function request(path, params = {}) {
  if (!API_KEY || API_KEY.startsWith("isi_")) {
    throw new Error("API key belum diisi. Salin .env.example menjadi .env lalu isi VITE_TMDB_API_KEY");
  }
  const qs = new URLSearchParams({ api_key: API_KEY, language: "id-ID", ...params });
  const res = await fetch(`${BASE}${path}?${qs}`);
  if (res.status === 401) throw new Error("API key tidak valid");
  if (!res.ok) throw new Error(`Permintaan gagal (HTTP ${res.status})`);
  return res.json();
}

export const getPopular = (page = 1) => request("/movie/popular", { page });

export const searchMovies = (query, page = 1) =>
  request("/search/movie", { query, page, include_adult: false });

export async function getMovie(id) {
  const movie = await request(`/movie/${encodeURIComponent(id)}`, {
    append_to_response: "credits,videos",
    include_video_language: "id,en,null",
  });
  if (!movie.overview) {
    const en = await request(`/movie/${encodeURIComponent(id)}`, { language: "en-US" });
    movie.overview = en.overview;
  }
  return movie;
}
