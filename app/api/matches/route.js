import { getMatches, parisDate } from '../../../lib/football';

export async function GET(req) {
  const day = new URL(req.url).searchParams.get('day');
  const safe = /^\d{4}-\d{2}-\d{2}$/.test(day || '') ? day : parisDate();
  return Response.json(await getMatches(safe));
}
