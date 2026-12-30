import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LEAGUES, leagueBySlug, getStandings, getScorers } from '../../../lib/football';
import DataNotice from '../../../components/DataNotice';

export const revalidate = 1800;
export const generateStaticParams = () => LEAGUES.map((l) => ({ ligue: l.slug }));

export async function generateMetadata({ params }) {
  const l = leagueBySlug((await params).ligue);
  return { title: l ? `Classement ${l.name}` : 'Classement' };
}

export default async function Ligue({ params }) {
  const l = leagueBySlug((await params).ligue);
  if (!l) notFound();
  const [st, sc] = await Promise.all([getStandings(l.code), getScorers(l.code)]);
  return (
    <div className="wrap page">
      <span className="eb">{l.country}</span>
      <h1 className="ttl">Classement {l.name}</h1>
      <div className="pills ltabs">
        {LEAGUES.map((x) => <Link key={x.slug} href={`/classements/${x.slug}`} className={x.slug === l.slug ? 'on' : ''}>{x.name}</Link>)}
      </div>
      <div className="cols">
        <section>
          {!st.error && st.matchday && <p className="lead">Après la {st.matchday}e journée.</p>}
          {st.error ? <DataNotice error={st.error} /> : (
            <div className="tbl"><table>
              <thead><tr><th>#</th><th style={{ textAlign: 'left' }}>Club</th><th>J</th><th>G</th><th>N</th><th>P</th><th>Buts</th><th>Diff.</th><th>Pts</th></tr></thead>
              <tbody>{st.table.map((r) => (
                <tr key={r.team.id} className={r.position <= 4 ? 'top' : ''}>
                  <td className="pos">{r.position}</td>
                  <td className="club"><span>{r.team.crest && <img src={r.team.crest} alt="" />}{r.team.shortName || r.team.name}</span></td>
                  <td>{r.playedGames}</td><td>{r.won}</td><td>{r.draw}</td><td>{r.lost}</td>
                  <td>{r.goalsFor}:{r.goalsAgainst}</td><td>{r.goalDifference > 0 ? '+' : ''}{r.goalDifference}</td>
                  <td className="pts">{r.points}</td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
        </section>
        <section>
          <h2 style={{ fontSize: 32, marginBottom: 14 }}>Meilleurs buteurs</h2>
          {sc.error ? <DataNotice error={sc.error} /> : (
            <div className="tbl"><table>
              <thead><tr><th>#</th><th style={{ textAlign: 'left' }}>Joueur</th><th>Buts</th><th>Passes</th><th>Pen.</th></tr></thead>
              <tbody>{sc.scorers.map((s, i) => (
                <tr key={s.player.id || i}>
                  <td className="pos">{i + 1}</td>
                  <td className="club"><span>{s.team?.crest && <img src={s.team.crest} alt="" />}{s.player.name}</span></td>
                  <td className="pts">{s.goals}</td><td>{s.assists ?? '–'}</td><td>{s.penalties ?? '–'}</td>
                </tr>
              ))}</tbody>
            </table></div>
          )}
        </section>
      </div>
    </div>
  );
}
