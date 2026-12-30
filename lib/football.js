// Données en direct : API football-data.org (v4).
// La clé se met dans la variable d'environnement FOOTBALL_DATA_TOKEN.
const BASE = process.env.FOOTBALL_DATA_BASE || 'https://api.football-data.org/v4';

export const LEAGUES = [
  { slug: 'premier-league', code: 'PL', name: 'Premier League', country: 'Angleterre' },
  { slug: 'liga', code: 'PD', name: 'Liga', country: 'Espagne' },
  { slug: 'serie-a', code: 'SA', name: 'Serie A', country: 'Italie' },
  { slug: 'bundesliga', code: 'BL1', name: 'Bundesliga', country: 'Allemagne' },
  { slug: 'ligue-1', code: 'FL1', name: 'Ligue 1', country: 'France' },
];
export const leagueBySlug = (s) => LEAGUES.find((l) => l.slug === s);
export const leagueByCode = (c) => LEAGUES.find((l) => l.code === c);

export const hasToken = () => Boolean(process.env.FOOTBALL_DATA_TOKEN);

async function get(path, revalidate) {
  if (!hasToken()) return { error: 'no-token' };
  try {
    const res = await fetch(BASE + path, {
      headers: { 'X-Auth-Token': process.env.FOOTBALL_DATA_TOKEN },
      next: { revalidate },
    });
    if (res.status === 429) return { error: 'rate' };
    if (!res.ok) return { error: 'http', status: res.status };
    return await res.json();
  } catch {
    return { error: 'network' };
  }
}

// Date du jour à Paris, au format AAAA-MM-JJ.
export function parisDate(date = new Date(), shiftDays = 0) {
  const d = new Date(date.getTime() + shiftDays * 86400000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(d);
}

export async function getMatches(day) {
  const start = new Date(day + 'T12:00:00Z');
  const from = parisDate(start, -1);
  const to = parisDate(start, 1);
  const codes = LEAGUES.map((l) => l.code).join(',');
  const data = await get(`/matches?competitions=${codes}&dateFrom=${from}&dateTo=${to}`, 60);
  if (data.error) return data;
  const matches = (data.matches || [])
    .filter((m) => parisDate(new Date(m.utcDate)) === day)
    .sort((a, b) => a.utcDate.localeCompare(b.utcDate));
  return { matches };
}

export async function getStandings(code) {
  const data = await get(`/competitions/${code}/standings`, 1800);
  if (data.error) return data;
  const total = (data.standings || []).find((s) => s.type === 'TOTAL');
  return { table: total ? total.table : [], season: data.season, matchday: data.season?.currentMatchday };
}

export async function getScorers(code, limit = 15) {
  const data = await get(`/competitions/${code}/scorers?limit=${limit}`, 3600);
  if (data.error) return data;
  return { scorers: data.scorers || [] };
}

export async function getMatch(id) {
  const data = await get(`/matches/${id}`, 60);
  if (data.error) return data;
  return { match: data };
}

export const LIVE = ['IN_PLAY', 'PAUSED', 'LIVE'];

export function statusLabel(m) {
  switch (m.status) {
    case 'IN_PLAY':
    case 'LIVE':
      return m.minute ? `${m.minute}'` : 'En direct';
    case 'PAUSED': return 'Mi-temps';
    case 'FINISHED':
    case 'AWARDED': return 'Terminé';
    case 'POSTPONED': return 'Reporté';
    case 'SUSPENDED': return 'Suspendu';
    case 'CANCELLED': return 'Annulé';
    default: return kickoff(m.utcDate);
  }
}

export const kickoff = (iso) =>
  new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));

export const longDate = (iso) =>
  new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(iso));
