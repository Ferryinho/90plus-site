'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LEAGUES, LIVE, statusLabel } from '../lib/football';
import DataNotice from './DataNotice';

function Row({ m }) {
  const live = LIVE.includes(m.status);
  const ft = m.score?.fullTime || {};
  const played = ft.home !== null && ft.home !== undefined;
  return (
    <Link href={`/match/${m.id}`} className={`mrow${live ? ' live' : ''}`}>
      <span className="st">{statusLabel(m)}</span>
      <span className="tm h">{m.homeTeam?.shortName || m.homeTeam?.name}{m.homeTeam?.crest && <img src={m.homeTeam.crest} alt="" />}</span>
      <span className="sc">{played ? `${ft.home} - ${ft.away}` : 'vs'}</span>
      <span className="tm a">{m.awayTeam?.crest && <img src={m.awayTeam.crest} alt="" />}{m.awayTeam?.shortName || m.awayTeam?.name}</span>
    </Link>
  );
}

export default function MatchList({ initial, day, poll = false, empty = 'Aucun match des 5 grands championnats ce jour-là.' }) {
  const [data, setData] = useState(initial);
  const [at, setAt] = useState(null);

  // Nouvelles données envoyées par le serveur (changement de jour, rafraîchissement).
  useEffect(() => { setData(initial); }, [initial]);

  useEffect(() => {
    if (!poll) return undefined;
    let stop = false;
    const tick = async () => {
      try {
        const r = await fetch(`/api/matches?day=${day}`, { cache: 'no-store' });
        if (!r.ok) return;
        const next = await r.json();
        // En cas d'erreur passagère, on garde les derniers scores affichés.
        if (!stop && !next.error) { setData(next); setAt(new Date()); }
      } catch {}
    };
    setAt(new Date());
    const id = setInterval(tick, 30000);
    const onShow = () => { if (document.visibilityState === 'visible') tick(); };
    document.addEventListener('visibilitychange', onShow);
    return () => { stop = true; clearInterval(id); document.removeEventListener('visibilitychange', onShow); };
  }, [poll, day]);

  if (data.error) return <DataNotice error={data.error} />;
  if (!data.matches.length) return <p className="notice">{empty}</p>;

  const groups = LEAGUES.map((l) => ({ l, ms: data.matches.filter((m) => m.competition?.code === l.code) })).filter((g) => g.ms.length);
  const liveCount = data.matches.filter((m) => LIVE.includes(m.status)).length;

  return (
    <div className="mlist">
      {poll && (
        <p className="upd">
          {liveCount ? <><b className="dot" /> {liveCount} match{liveCount > 1 ? 's' : ''} en cours</> : 'Pas de match en cours'}
          {' · '}mise à jour automatique toutes les 30 secondes{at ? ` (dernière à ${at.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })})` : ''}
        </p>
      )}
      {groups.map(({ l, ms }) => (
        <section key={l.code} className="mgroup">
          <h3><Link href={`/classements/${l.slug}`}>{l.name}</Link><small>{l.country}</small></h3>
          {ms.map((m) => <Row key={m.id} m={m} />)}
        </section>
      ))}
    </div>
  );
}
