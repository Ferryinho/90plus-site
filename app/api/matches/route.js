import { getMatches, parisDate } from '../../../lib/football';

// Toujours exécutée à la demande : le cache de 30 s se fait au niveau des données (voir lib/football.js).
export const dynamic = 'force-dynamic';

export async function GET(req) {
  const day = new URL(req.url).searchParams.get('day');
  const safe = /^\d{4}-\d{2}-\d{2}$/.test(day || '') ? day : parisDate();
  return Response.json(await getMatches(safe), { headers: { 'Cache-Control': 'no-store' } });
}
