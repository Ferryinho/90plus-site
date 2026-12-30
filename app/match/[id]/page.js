import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMatch, statusLabel, longDate, kickoff, LIVE, leagueByCode } from '../../../lib/football';
import DataNotice from '../../../components/DataNotice';
import AutoRefresh from '../../../components/AutoRefresh';

export const revalidate = 30;
export const metadata = { title: 'Match' };

export default async function Match({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const { match: m, error } = await getMatch(id);
  if (error) return <div className="wrap page"><h1 className="ttl">Match</h1><DataNotice error={error} /></div>;
  const ft = m.score?.fullTime || {};
  const ht = m.score?.halfTime || {};
  const played = ft.home !== null && ft.home !== undefined;
  const live = LIVE.includes(m.status);
  const lg = leagueByCode(m.competition?.code);
  const goals = (m.goals || []).slice().sort((a, b) => (a.minute || 0) - (b.minute || 0));
  return (
    <div className="wrap page">
      {(live || ['TIMED', 'SCHEDULED'].includes(m.status)) && <AutoRefresh />}
      <span className="eb">{m.competition?.name}{m.matchday ? ` · ${m.matchday}e journée` : ''}</span>
      <h1 className="ttl">{m.homeTeam?.shortName} – {m.awayTeam?.shortName}</h1>
      <p className="lead">{longDate(m.utcDate)}, {kickoff(m.utcDate)}{m.venue ? ` · ${m.venue}` : ''}</p>
      <div className="mhead">
        <div>{m.homeTeam?.crest && <img src={m.homeTeam.crest} alt="" />}<b>{m.homeTeam?.name}</b></div>
        <div>
          <div className="big-sc">{played ? `${ft.home} - ${ft.away}` : 'VS'}</div>
          <span className={`mstat${live ? ' live' : ''}`}>{statusLabel(m)}</span>
          {ht.home !== null && ht.home !== undefined && <div className="mstat">Mi-temps : {ht.home} - {ht.away}</div>}
        </div>
        <div>{m.awayTeam?.crest && <img src={m.awayTeam.crest} alt="" />}<b>{m.awayTeam?.name}</b></div>
      </div>
      <section className="sec">
        <h2 style={{ fontSize: 32, marginBottom: 14 }}>Les buteurs</h2>
        {goals.length ? (
          <ul className="goals">{goals.map((g, i) => (
            <li key={i}><b>{g.minute}{g.injuryTime ? `+${g.injuryTime}` : ''}'</b><span>{g.scorer?.name}{g.type === 'PENALTY' ? ' (penalty)' : g.type === 'OWN' ? ' (contre son camp)' : ''} · {g.team?.shortName || g.team?.name}</span></li>
          ))}</ul>
        ) : <p className="notice">{played ? 'Le détail des buteurs n’est pas disponible pour ce match.' : 'Les buteurs s’afficheront ici pendant le match.'}</p>}
      </section>
      {lg && <p style={{ marginTop: 32 }}><Link className="more" href={`/classements/${lg.slug}`}>Voir le classement {lg.name}</Link></p>}
    </div>
  );
}
