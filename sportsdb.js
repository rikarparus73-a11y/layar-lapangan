// TheSportsDB API v1. Key gratis "123"; key premium bisa diisi lewat VITE_SPORTSDB_KEY di .env.
// Batas paket gratis: daftar liga maks. 10 klub, pencarian API sangat terbatas,
// pertandingan terakhir hanya 1 laga kandang, maks. 30 permintaan per menit.
const KEY = import.meta.env.VITE_SPORTSDB_KEY || "123";
const BASE = `https://www.thesportsdb.com/api/v1/json/${KEY}`;

export const LEAGUES = [
  "English Premier League",
  "Spanish La Liga",
  "Italian Serie A",
  "German Bundesliga",
  "French Ligue 1",
];

async function request(path) {
  const res = await fetch(`${BASE}/${path}`);
  if (res.status === 429) throw new Error("Terlalu banyak permintaan. Tunggu satu menit lalu coba lagi");
  if (!res.ok) throw new Error(`Permintaan gagal (HTTP ${res.status})`);
  return res.json();
}

const onlySoccer = (teams) => (teams || []).filter((t) => t.strSport === "Soccer");

// Daftar klub disimpan di sessionStorage supaya hemat kuota permintaan
export async function getTeamsByLeague(league) {
  const cacheKey = `teams:${KEY}:${league}`;
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey));
    if (cached) return cached;
  } catch { /* cache tidak tersedia, ambil dari API */ }

  const data = await request(`search_all_teams.php?l=${encodeURIComponent(league)}`);
  const teams = onlySoccer(data.teams);
  if (teams.length) {
    try { sessionStorage.setItem(cacheKey, JSON.stringify(teams)); } catch { /* abaikan */ }
  }
  return teams;
}

// Semua klub dari 5 liga; liga yang gagal dimuat dilewati
async function getAllTeams() {
  const results = await Promise.allSettled(LEAGUES.map(getTeamsByLeague));
  if (results.every((r) => r.status === "rejected")) throw results[0].reason;
  return results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
}

const normalize = (s) => String(s || "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

// Pencarian API gratis sangat terbatas, jadi digabung dengan pencarian di daftar 5 liga
export async function searchTeams(query) {
  const q = normalize(query);
  const matches = (t) => normalize(`${t.strTeam},${t.strTeamAlternate || ""}`).includes(q);
  const [local, remote] = await Promise.allSettled([
    getAllTeams(),
    request(`searchteams.php?t=${encodeURIComponent(query)}`).then((d) => onlySoccer(d.teams)),
  ]);
  if (local.status === "rejected" && remote.status === "rejected") throw local.reason;
  const found = [...(local.value || []), ...(remote.value || [])].filter(matches);
  return [...new Map(found.map((t) => [t.idTeam, t])).values()];
}

export async function getTeam(id) {
  const data = await request(`lookupteam.php?id=${encodeURIComponent(id)}`);
  // Pastikan klub yang dikembalikan memang yang diminta
  const team = data.teams?.find((t) => t.idTeam === id);
  if (team) return team;
  return (await getAllTeams()).find((t) => t.idTeam === id) || null;
}

export async function getLastEvents(id) {
  const data = await request(`eventslast.php?id=${encodeURIComponent(id)}`);
  return (data.results || []).filter((e) => e.idHomeTeam === id || e.idAwayTeam === id);
}

export const badge = (t) => t.strBadge || t.strTeamBadge || "";
