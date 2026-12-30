import Link from 'next/link';
import { LEAGUES, getMatches, getStandings, parisDate } from '../lib/football';
import { getArticles } from '../lib/content';
import MatchList from '../components/MatchList';
import ArticleCard from '../components/ArticleCard';
import DataNotice from '../components/DataNotice';
import { SITE } from '../lib/site';

export const revalidate = 60;

export default async function Home() {
  const day = parisDate();
  const [matches, pl] = await Promise.all([getMatches(day), getStandings('PL')]);
  const recaps = getArticles('recap');
  const analyses = getArticles('analyse');
  const actus = getArticles('actu');

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <img className="logo" src="/logo.png" alt={`Logo ${SITE.name}`} />
          <div>
            <span className="eb">{SITE.slogan}</span>
            <h1>Récaps <i>&amp;</i> avant-matchs</h1>
            <div className="pills">
              {LEAGUES.map((l) => <Link key={l.slug} href={`/classements/${l.slug}`}>{l.name}</Link>)}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap page">
        <div className="cols">
          <section>
            <div className="sechead"><h2>Les matchs du jour</h2><Link className="more" href="/direct">Tout le direct</Link></div>
            <MatchList initial={matches} day={day} poll />
          </section>
          <section>
            <div className="sechead"><h2>Dernier récap</h2><Link className="more" href="/recaps">Tous les récaps</Link></div>
            {recaps[0] && <ArticleCard a={recaps[0]} big />}
            <div className="sechead" style={{ marginTop: 32 }}><h2>Premier League</h2><Link className="more" href="/classements/premier-league">Classement complet</Link></div>
            {pl.error ? <DataNotice error={pl.error} /> : (
              <div className="tbl"><table><thead><tr><th>#</th><th style={{ textAlign: 'left' }}>Club</th><th>J</th><th>Pts</th></tr></thead><tbody>
                {pl.table.slice(0, 6).map((r) => (
                  <tr key={r.team.id} className={r.position <= 4 ? 'top' : ''}>
                    <td className="pos">{r.position}</td>
                    <td className="club"><span>{r.team.crest && <img src={r.team.crest} alt="" />}{r.team.shortName || r.team.name}</span></td>
                    <td>{r.playedGames}</td><td className="pts">{r.points}</td>
                  </tr>
                ))}
              </tbody></table></div>
            )}
          </section>
        </div>

        <section className="sec">
          <div className="sechead"><h2>Analyses d'avant-match</h2><Link className="more" href="/analyses">Toutes les analyses</Link></div>
          <div className="grid">{analyses.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>

        <section className="sec">
          <div className="sechead"><h2>Les récaps</h2><Link className="more" href="/recaps">Tous les récaps</Link></div>
          <div className="grid">{recaps.slice(1, 4).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>

        <section className="sec">
          <div className="sechead"><h2>L'actu</h2><Link className="more" href="/actus">Toutes les actus</Link></div>
          <div className="grid">{actus.slice(0, 4).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </section>
      </div>
    </>
  );
}
