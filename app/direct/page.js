import Link from 'next/link';
import { getMatches, parisDate, longDate } from '../../lib/football';
import MatchList from '../../components/MatchList';

export const metadata = { title: 'Direct et scores' };
export const revalidate = 60;

const DAYS = [['hier', 'Hier', -1], ['', "Aujourd'hui", 0], ['demain', 'Demain', 1]];

export default async function Direct({ searchParams }) {
  const sp = await searchParams;
  const sel = DAYS.find((d) => d[0] === (sp?.jour || '')) || DAYS[1];
  const day = parisDate(new Date(), sel[2]);
  const data = await getMatches(day);
  return (
    <div className="wrap page">
      <span className="eb">Scores en direct</span>
      <h1 className="ttl">Direct <i>&amp;</i> scores</h1>
      <p className="lead">Les matchs des 5 grands championnats, {longDate(day + 'T12:00:00Z')}. Clique un match pour le détail.</p>
      <div className="days">
        {DAYS.map(([k, l]) => <Link key={l} href={k ? `/direct?jour=${k}` : '/direct'} className={sel[1] === l ? 'on' : ''}>{l}</Link>)}
      </div>
      <MatchList initial={data} day={day} poll={sel[2] === 0} />
    </div>
  );
}
